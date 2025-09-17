import React from "react";
import './cards.css'
import { CardsData } from "../../data/data";
import  Card  from "../card/Card";
const Cards = () =>{
    return(
        <div className="Cards">
        
            {CardsData.map((cards, id)=>{
                return(
                    <div className="parentContainer" key={id}>
                        <Card
                        title={cards.title}
                        color={cards.color}
                        barValue={cards.barValue}
                        value={cards.value}
                        png={cards.png}
                        series={cards.series}
                        />
                    </div>
                )
                })}
        </div>
    )
}
export default Cards;