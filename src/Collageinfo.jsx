import axios from 'axios';
import {useState,useEffect} from 'react'
import {Chart as ChartJS} from 'chart.js/auto'
import {Bar} from 'react-chartjs-2'
function Collageinfo(){
const [data,setData]=useState([])
const [collagedata,setCollagedata]=useState([])

useEffect(()=>{

     axios.post('http://localhost:5000/Collageinfo')
    .then(res=>{setData(res.data)
  setCollagedata(res.data)})
    .catch(err=>console.log(err))

    

},[])



const chartdata={
   labels:  data.map((_,i)=> `year ${i+1}`),
    datasets:[{
        label: 'Revenuedate',
       // data: data[0].annualCapitalStock
    }]

}
   



    return(
        <div>
        {/* { <pre>{data.length || JSON.stringify({
           // symbol:first.symbol,
            date:first.date,
            revenue:first.revenue,
            grossProfit:first.grossProfit,
            loss:first.revenue-first.grossProfit,
        },null,2)
        }</pre> } */}
        <p>{JSON.stringify(collagedata,null,2)}</p>
      <Bar data={chartdata} />
    
    </div>
  );
    


}
export default Collageinfo;