export {};


declare global{
namespace NodeJS{
    interface ProcessEnv{
        BROWSER: "chrome" | "firefox",
        ENV: "uat" | "prod" | "test" ,
        BASEURL: "BASEURL",
        BASEURLPB: "BASEURLPB",
        HEAD: "true" | "false"
    }
}
}