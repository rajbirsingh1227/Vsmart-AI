from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "online"
    assert data["service"] == "VSmart AI Gateway"

def test_health_endpoint():
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_chat_completion_endpoint():
    payload = {
        "model": "deepseek-r1",
        "messages": [{"role": "user", "content": "Test prompt for VSmart"}]
    }
    response = client.post("/api/v1/chat/completions", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["model"] == "deepseek-r1"
    assert "Test prompt for VSmart" in data["choices"][0]["message"]["content"]

def test_code_execution_endpoint():
    payload = {
        "code": "print('Hello VSmart Sandbox')",
        "language": "python"
    }
    response = client.post("/api/v1/sandbox/execute", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
