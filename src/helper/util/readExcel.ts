import * as XLSX from 'xlsx';
import path from 'path';



export function readExcel(filepath: string, sheetname: string){
    const fullpath = path.resolve(filepath);
    const workbook = XLSX.readFile(fullpath);
    const sheet= workbook.Sheets[sheetname];
    const data=XLSX.utils.sheet_to_json(sheet);
    //console.log(data)
    return data;
}