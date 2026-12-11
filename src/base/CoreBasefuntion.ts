import {Page,expect} from "@playwright/test";


export interface CoreBasefuntion {
    goto(url: string): Promise<void>;
    waitandclick(locator: string): Promise<void>;
    navigateTo(locator: string): Promise<void>;
    entertext(locator: string, text: string): Promise<void>;
    entertextpoms(locator: string, text: string): Promise<void>;
    entertextpom(locator: string, text: string): Promise<void>;
    assertTitle(title: string): Promise<void>;
    assertEleEnable(locator: string): Promise<void>;
    assertgetText(text: string, locator: string): Promise<void>;
}
