import fetch from "node-fetch";
import { expect } from "chai";
import Ajv from "ajv";
import schema_login from "../onrenderSchema.js";

describe("API Test Suite coba", async function(){

    it("Login success", async function(){
        // bikin bodynyanpm run test
        const newpost = {
            password: "admin",
            username: "admin"
        };
         // tembak url
        const response = await fetch('https://belajar-bareng.onrender.com/api/login', {
        method: 'POST', 
            headers: {
                "Content-Type": "application/json",
                "x-api-key": "reqres_73cf8090ed9d410ab8e0ad831e50df00"
            },
            body: JSON.stringify(newpost)
    });
        expect(response.status).to.equal(200)
        // ambil body JSON
        const body = await response.json();
        // validasi message
        expect(body.message).to.equal("Login successful");
        // simpan token ke global
        global.token = body.token;
});
    it("Get list user", async function(){
        // tembak url
        const response = await fetch('https://belajar-bareng.onrender.com/api/users',
        {
            headers: {
                "Authorization": `Bearer ${global.token}`
            }
        });
        // validasi http status nya harus 200
        expect(response.status).to.equal(200)
    });
        // validasi JSON Schema
        const ajv = new Ajv()
        const data = await response.json();
        const cekcek = ajv.compile(schema_login)
        const hasil_schema = cekcek(data)

        expect(hasil_schema).to.be.true
    });
    //  it("Login with empty password", async function(){
    //      // tembak url reqres
    //     const response = await fetch('https://belajar-bareng.onrender.com/api/login')
    //     method: 'POST',
    //         headers: {
    //             "Content-Type": "application/json",
    //             "x-api-key": "reqres_73cf8090ed9d410ab8e0ad831e50df00"
    //         },
    //         body: JSON.stringify(newPost)
    // });
