import React from "react";
import './Updates.css'
import { UpdatesData } from '/Users/Shhruzz/Documents/designpro/Dashboard-starter-master/src/data/data';
const Updates = () =>{
 return (
    <div className="Updates">
            {UpdatesData.map((update)=>{
                return(
                        <div className="update">
                            <img src={update.img} alt="" />
                            <div className="noti">
                                <div style={{marginBottom:'0.5rem'}}>
                                    <span>{update.Name}</span>
                                   <span>{update.noti}</span>
                                </div>
                                <span>{update.time}</span>
                            </div>
                            
                        </div>
                       
                )
                })}
    </div>
 )    
}
export default Updates;