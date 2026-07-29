def test_create_and_list_task(client, auth_headers):
    resp = client.post("/tasks/", json={"title": "Write report"}, headers=auth_headers)
    assert resp.status_code == 201
    assert resp.json()["title"] == "Write report"
    assert resp.json()["completed"] is False

    resp = client.get("/tasks/", headers=auth_headers)
    assert resp.status_code == 200
    assert len(resp.json()) == 1


def test_requires_auth(client):
    resp = client.get("/tasks/")
    assert resp.status_code == 401


def test_update_task(client, auth_headers):
    create = client.post("/tasks/", json={"title": "Draft"}, headers=auth_headers)
    task_id = create.json()["id"]

    resp = client.patch(f"/tasks/{task_id}", json={"completed": True}, headers=auth_headers)
    assert resp.status_code == 200
    assert resp.json()["completed"] is True


def test_delete_task(client, auth_headers):
    create = client.post("/tasks/", json={"title": "Temp"}, headers=auth_headers)
    task_id = create.json()["id"]

    resp = client.delete(f"/tasks/{task_id}", headers=auth_headers)
    assert resp.status_code == 204

    resp = client.get(f"/tasks/{task_id}", headers=auth_headers)
    assert resp.status_code == 404


def test_filter_by_completed(client, auth_headers):
    client.post("/tasks/", json={"title": "Done task"}, headers=auth_headers)
    client.post("/tasks/", json={"title": "Pending task"}, headers=auth_headers)
    all_tasks = client.get("/tasks/", headers=auth_headers).json()
    client.patch(f"/tasks/{all_tasks[1]['id']}", json={"completed": True}, headers=auth_headers)

    resp = client.get("/tasks/?completed=false", headers=auth_headers)
    assert all(t["completed"] is False for t in resp.json())


def test_user_cannot_see_others_tasks(client):
    client.post("/auth/register", json={"email": "u1@example.com", "password": "secret123"})
    client.post("/auth/register", json={"email": "u2@example.com", "password": "secret123"})

    token1 = client.post(
        "/auth/login", data={"username": "u1@example.com", "password": "secret123"}
    ).json()["access_token"]
    token2 = client.post(
        "/auth/login", data={"username": "u2@example.com", "password": "secret123"}
    ).json()["access_token"]

    headers1 = {"Authorization": f"Bearer {token1}"}
    headers2 = {"Authorization": f"Bearer {token2}"}

    create = client.post("/tasks/", json={"title": "User1 task"}, headers=headers1)
    task_id = create.json()["id"]

    resp = client.get(f"/tasks/{task_id}", headers=headers2)
    assert resp.status_code == 404


def test_create_task_with_category(client, auth_headers):
    resp = client.post(
        "/tasks/", json={"title": "Buy groceries", "category": "Personal"}, headers=auth_headers
    )
    assert resp.status_code == 201
    assert resp.json()["category"] == "Personal"


def test_filter_by_category(client, auth_headers):
    client.post("/tasks/", json={"title": "Work task", "category": "Work"}, headers=auth_headers)
    client.post("/tasks/", json={"title": "Home task", "category": "Personal"}, headers=auth_headers)

    resp = client.get("/tasks/?category=Work", headers=auth_headers)
    assert len(resp.json()) == 1
    assert resp.json()[0]["title"] == "Work task"


def test_search_by_title(client, auth_headers):
    client.post("/tasks/", json={"title": "Finish resume"}, headers=auth_headers)
    client.post("/tasks/", json={"title": "Buy milk"}, headers=auth_headers)

    resp = client.get("/tasks/?search=resume", headers=auth_headers)
    assert len(resp.json()) == 1
    assert "resume" in resp.json()[0]["title"].lower()


def test_sort_by_title_ascending(client, auth_headers):
    client.post("/tasks/", json={"title": "Zebra task"}, headers=auth_headers)
    client.post("/tasks/", json={"title": "Apple task"}, headers=auth_headers)

    resp = client.get("/tasks/?sort_by=title&order=asc", headers=auth_headers)
    titles = [t["title"] for t in resp.json()]
    assert titles == sorted(titles)


def test_stats_endpoint(client, auth_headers):
    client.post("/tasks/", json={"title": "Task 1", "priority": "high"}, headers=auth_headers)
    client.post("/tasks/", json={"title": "Task 2", "priority": "low"}, headers=auth_headers)
    all_tasks = client.get("/tasks/", headers=auth_headers).json()
    client.patch(f"/tasks/{all_tasks[0]['id']}", json={"completed": True}, headers=auth_headers)

    resp = client.get("/tasks/stats", headers=auth_headers)
    assert resp.status_code == 200
    data = resp.json()
    assert data["total"] == 2
    assert data["completed"] == 1
    assert data["pending"] == 1
    assert data["completion_rate"] == 50.0
    assert data["by_priority"]["high"] == 1
    assert data["by_priority"]["low"] == 1