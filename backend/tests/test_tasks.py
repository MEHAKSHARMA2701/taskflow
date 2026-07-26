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
    incomplete = client.post("/tasks/", json={"title": "Pending task"}, headers=auth_headers)
    client.patch(
        f"/tasks/{client.get('/tasks/', headers=auth_headers).json()[1]['id']}",
        json={"completed": True},
        headers=auth_headers,
    )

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