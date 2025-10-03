import { useEffect, useState } from "react";

export function App() {
  const [second, setSecond] = useState(0);
  const [minute, setMinute] = useState(0);
  const [hour, setHour] = useState(0);
  const [IntervalTime,setIntervalTime] = useState(1000);
  const [IsUseEffectRunning,setIsUseEffectRunning] = useState(false);
    console.log("IsUseEffectRunning =  ",IsUseEffectRunning);
    
    

    useEffect(() => {
        console.log("useEffect chlaa");
        if(!IsUseEffectRunning) return;

        console.log("setInterval set hogaya"); 
        let intervalId = setInterval(() => {    
            setSecond( (prevSecond) =>{
                if(prevSecond == 59){
                    setMinute( (prevMinute)=>{
                        if(prevMinute == 59){
                            setHour( (prevHour)=>{return prevHour + 1});
                            return 0;
                        }
                        return prevMinute + 1;
                    });
                    return 0;
                }
                return prevSecond + 1
            });
        },  IntervalTime);

        return ()=>{
            console.log("setInterval deleted");
            clearInterval(intervalId);
        }
    },[IntervalTime,IsUseEffectRunning]);
  

  return (
    <>
      <div className="container h-100 justify-content-center">
        <div className="row justify-content-center  ">
          <div className="col-sm-6 mt-4 d-flex flex-column justify-content-center">
            <h1 className="text-center">{`${hour >= 10 ? hour : "0"+hour}:${minute >= 10 ? minute : "0"+minute}:${second >= 10 ? second:"0"+second}`}</h1>
            <div className="d-flex justify-content-center">
              <button
                className="btn btn-outline-success me-2"
               onClick={ ()=>{setIntervalTime(IntervalTime/2)} }
              >
                Increase(2x)
              </button>
              <button
                className="btn btn-outline-danger"
                onClick={ ()=>{setIntervalTime(IntervalTime*2)} }
              >
                Decrease(2x)
              </button>
            </div>
            <div className="d-flex justify-content-center mt-2">
              <button
                className="btn btn-outline-warning me-2"
                onClick={()=>{setIsUseEffectRunning(true)}}
              >
                Start
              </button>
              <button
                className="btn btn-outline-secondary me-2"
                onClick={()=>{setIsUseEffectRunning(false)}}
              >
                Stop
              </button>
              <button
                className="btn btn-outline-dark"
                onClick={()=>{setSecond(0); setMinute(0) ;setHour(0); setIsUseEffectRunning(false)}}
              >
                Reset
              </button>
            </div>
            <h5>IntervalTime - {IntervalTime}ms</h5>
          </div>
        </div>
      </div>
    </>
  );
}
