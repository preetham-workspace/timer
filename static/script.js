
const sectime=document.getElementById("sectime")

let actualTime=0


async function getTime(){3
    const startTime=new Date()
    const response=await fetch("/get_time");
    const data=await response.json()
    console.log(data.timestamp)
    return {"timestam":data.timestamp,
        "startTime":startTime
        }
}

function convertTime(timestamp){
    const thisTime=new Date(timestamp*1000);
    return thisTime
}

async function timer(){
    const timestamp=await getTime();
    const actualTime=convertTime(timestamp.timestam)
    console.log(actualTime)
}

timer()

