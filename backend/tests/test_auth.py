def test_register_new_user(client):
    resp = client.post("/auth/register", json={"email": "a@example.com", "password": "secret123"})
    assert resp.status_code == 201
    body = resp.json()
    assert body["email"] == "a@example.com"
    assert "hashed_password" not in body  # never leak the hash


def test_register_duplicate_email_fails(client):
    client.post("/auth/register", json={"email": "a@example.com", "password": "secret123"})
    resp = client.post("/auth/register", json={"email": "a@example.com", "password": "other456"})
    assert resp.status_code == 400


def test_login_success(client):
    client.post("/auth/register", json={"email": "a@example.com", "password": "secret123"})
    resp = client.post("/auth/login", data={"username": "a@example.com", "password": "secret123"})
    assert resp.status_code == 200
    assert "access_token" in resp.json()


def test_login_wrong_password_fails(client):
    client.post("/auth/register", json={"email": "a@example.com", "password": "secret123"})
    resp = client.post("/auth/login", data={"username": "a@example.com", "password": "wrong"})
    assert resp.status_code == 401


def test_login_unknown_user_fails(client):
    resp = client.post("/auth/login", data={"username": "nobody@example.com", "password": "x"})
    assert resp.status_code == 401