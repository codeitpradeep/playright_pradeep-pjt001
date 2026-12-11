import { info } from "node:console";
import { format, transports } from "winston";

export function options(scenarioName: string){
    return{
        transports:[
            new transports.File({
                filename: `test-res/logs/${scenarioName}/log.log`,
                level: 'info',
                format: format.combine(
                    format.timestamp({format: 'MMM-DD-YYYY HH:mm:ss'}),
                    format.printf(info => `${info.level}: ${[info.timestamp]}: ${info.message}`)
                )
            })
        ]
    }
}