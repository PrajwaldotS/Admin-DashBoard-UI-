import React from 'react'
import '../components/mainDash.css'
import Cards from './cards/Cards'
import Table from './Table/Table'
const MainDash = () =>{
    return (
      <div className="MainDash">
        <h1>DashBoard</h1>
        <Cards/> 
        <Table/> 

      </div>
    )
}
export default MainDash;