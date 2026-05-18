import type {APIGatewayProxyEvent, APIGatewayProxyResult} from "aws-lambda";

export  async function ping(event: APIGatewayProxyEvent): Promise <APIGatewayProxyResult>{
    console.log("Evento desde API gateway", event);
    console.log("Hola desde la lambda ping");

    return {
        statusCode: 200,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
            success: true,
            message: "Hola desde la lambda PING!"
        })
    }
}