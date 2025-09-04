// src/utils/logger.ts
export async function Log(stack: string, level: string, packageName: string, message: string) {
  const AUTH_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzdWJoaWtzaGFzMjJpdEBzcmlzaGFrdGhpLmFjLmluIiwiZXhwIjoxNzU2OTc3MjQzLCJpYXQiOjE3NTY5NzYzNDMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIzNTYxOTEwNy0wNmJmLTRhYjgtYmZkMi03MzIwNzU0ZDlhZTMiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzdWJoaWtzaGEgcyIsInN1YiI6Ijk1YmMyOWZlLTkzMjctNGYxZi04ZDU0LTIwYTJiNmNiNmI1ZSJ9LCJlbWFpbCI6InN1Ymhpa3NoYXMyMml0QHNyaXNoYWt0aGkuYWMuaW4iLCJuYW1lIjoic3ViaGlrc2hhIHMiLCJyb2xsTm8iOiIyMml0MTEyIiwiYWNjZXNzQ29kZSI6IkJVZVp1RCIsImNsaWVudElEIjoiOTViYzI5ZmUtOTMyNy00ZjFmLThkNTQtMjBhMmI2Y2I2YjVlIiwiY2xpZW50U2VjcmV0IjoiU3VUUFBUall1Qm5NVXJGbSJ9.2DkJrVwWExo1E4PjL7WVhn1Edzdu0oCS7jcP35dm15I"; // paste your token

  try {
    const response = await fetch("http://20.244.56.144/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": 'Bearer ${AUTH_TOKEN}'
      },
      body: JSON.stringify({ stack, level, package: packageName, message })
    });

    const data = await response.json();
    console.log("Log Response:", data);
  } catch (error) {
    console.error("Log Error:", error);
  }
}