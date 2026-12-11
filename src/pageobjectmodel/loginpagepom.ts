

export class Loginpagepom {

    protected getpagelocator(key: string) : string{

        const myMap = new Map<string, string>();
        let locatorpom : any;

        myMap.set("firstName" , "//input[@id='customer.firstName']")
        
        locatorpom = myMap.get(key);
        return locatorpom;
    }
}