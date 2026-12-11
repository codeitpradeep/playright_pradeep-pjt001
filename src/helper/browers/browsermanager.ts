import {chromium,firefox,LaunchOptions} from "playwright-core"



export const invokeBowser = () =>{
    const browserType = process.env.BROWSER;
    const isHeadless = process.env.HEAD === 'true';
    const options: LaunchOptions = {
        headless: isHeadless,
    };
    switch(browserType){
        case "chrome":
            return chromium.launch(options);
            break;
        case "firefox":
            return firefox.launch(options);
            break;
        default:
            break;
    }
}