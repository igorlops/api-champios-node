interface HttpResponse {
    statusCode: number;
    body: any;
    error: boolean,
    message: string | null
}


export const ok = async (data:any):Promise<HttpResponse>  => {
    return {
        error: false,
        statusCode: 200,
        body: data,
        message: "Dados carregados com sucesso"
    }
}
export const created = async (data:any):Promise<HttpResponse>  => {
    return {
        error: false,
        statusCode: 201,
        body: data,
        message: "Criado com sucesso"
    }
}
export const noContent = async ():Promise<HttpResponse>  => {
    return {
        error: false,
        statusCode: 204,
        body: [],
        message: null
    }
}
export const error = async (message:string):Promise<HttpResponse>  => {
    return {
        error: true,
        statusCode: 400,
        body: [],
        message: message
    }
}
export const unauthorized = async ():Promise<HttpResponse>  => {
    return {
        error: true,
        statusCode: 403,
        body: [],
        message: "Não autorizado"
    }
}
