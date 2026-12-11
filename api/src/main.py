from fastapi import FastAPI

app = FastAPI()


@app.get("/")
def getRoot():
    return {"msg": "hello"}


@app.get("/users/{userId}")
async def getUser(userId):
    return {"user": userId}
