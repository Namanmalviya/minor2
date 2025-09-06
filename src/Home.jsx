import logo from './logo.jpg'
import { chart as chartJS } from 'chart.js/auto'
import { useRef,useState } from 'react'
import { Bar, Doughnut, Line } from 'react-chartjs-2'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { FaArrowTrendUp } from "react-icons/fa6";
function Home() {
    const collages = [
        'IIT Bombay',
        'IIT Delhi',
        'IIT Madras',
        'IIT Kharagpur',
        'IIT Mangaliya',
        'IIT Mangaliya',
        'IIT Mangaliya',
        'IIT Mangaliya',
        'IIT Mangaliya',
        'IIT Mangaliya',
        'IIT Mangaliya',
        'IIT Mangaliya',
    ]

    const Navigate = useNavigate();
    const [loading,setLoading]=useState(false)
    const collageinfo = async () => {
        try {
            const response = await axios.post('http://localhost:5000/Collageinfo')
                  setLoading(true)

             setTimeout(() => { 
           setLoading(false)
             Navigate('/Collageinfo')
            }, 2000)
          
        }
        catch (err) {
            console.log(err)
        }
    }
    const aboutRef = useRef();
    const scrolltoabout = () => {
        if (aboutRef.current) {
            aboutRef.current.scrollIntoView({
                behavior: "smooth",
            })
        }
    }
  
    const toprofile=()=>
        {
            Navigate('/profile')
        }



    return (<div className={`bg-slate-900 `}>{loading &&(
        <div className="fixed inset-0 flex items-center justify-center h-100vw bg-black backdrop-blur-lg bg-opacity-50 z-50 text-white ">fetching data...</div>
    )}
        <nav className="h-[70px] bg-slate-900 flex items-center border-1 fixed border-b-2 border-white cursor-pointer ">
            <div className="h-[60px] w-[400px] ml-10 flex">
                <img className='h-[50px] w-[50px] mix-blend-multiply flex mt-1 bg-transparent' src={logo} alt="" />
                <div>
                    <p className="font-bold text-xl text-blue-500">Innovation Excellence Portal</p>
                    <p className="font-semibold text-white">government of india initiative</p>
                </div>
            </div>
            <div>
                <input className='h-[30px] w-[250px] placeholder:text-center rounded-lg' type="text" placeholder='search' />
                <button className='bg-white rounded-lg ml-3 h-[30px] w-[70px]'>search</button>
            </div>
            <div className='flex justify-around w-[400px] ml-20 text-white font-bold'>
                <select name='filter' className='font-bold text-lg flex ml-4 rounded-lg bg-black text-white'>
                    <option value={''}>filter</option>
                    <option value={'technological'}>technologicval</option>
                    <option value={'human'}>human</option>
                    <option value={'medical'}>medical</option>
                    <option value={'education'}>education</option>
                </select>
                <div onClick={scrolltoabout} className='cursor-pointer text-white'>
                    <p> about us</p>
                </div>
                <p onClick={toprofile}>profile</p>
                <p>logout</p>

            </div>
        </nav>

        <div className='flex pt-16'>

            <div className='w-[400px] h-[600px]  bg-slate-900 border-[1px] border-white border-solid flex justify-center  overflow-y-scroll '>

                <ul>
                    <h1 className='text-white mt-5 ml-5 font-bold text-2xl'><u>Top Growing Institutes</u></h1>
                    {collages.map((collage, index) => (

                        <li key={index} className='font-bold text-white bg-slate-800 h-[50px] border-[1px] border-white mt-5 flex items-center pl-5 rounded-lg w-[330px] justify-between cursor-pointer ' onClick={collageinfo}>
                            <div className='flex'>{index + 1}
                                <p className='mr-3'>.</p>   {collage}
                            </div>
                            <div className='text-sm font-bold text-green-400 mr-3'><FaArrowTrendUp /> +{Math.floor(Math.random() * 1000) / 100}</div>

                        </li>
                    ))}

                </ul>
            </div>
            <div className='flex-1 bg-slate-900 border border-white'>
                <p className='h-[50px] w-[500px] bg-slate-500 mt-7 ml-7 rounded-2xl flex justify-between items-center text-white font-bold text-2xl pl-7'>1. {collages[0]}, Maharashtra <div className='text-green-400 pr-7'><p className='flex justify-center'><FaArrowTrendUp /></p><p className='text-sm'>Top Growing</p></div></p>
                <div className='h-[300px] w-[300px]'>
                <Bar
                    data={{
                        labels: ['2021', '2022', '2023', '2024'],
                        datasets: [{
                            label: "years",
                            data: ['200', '300', '400', '600'],
                        }]
                    }} />
                    </div>
            </div>

        </div>
        <div className='text-white' ref={aboutRef}>
            <h2>about us</h2>
            Excellence innovation portal is a smart ai website that gives the leatest data and future predicts of new innovation all around the world ,
            Where the innovation took place? 
            Where invented and by whome?
            what aree the future growth and investments
        </div>
        <footer className='text-white pt-20 border-t-2 border-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam commodi, id nam repellat provident reprehenderit atque molestiae perspiciatis, corrupti amet ea officia mollitia! Amet, doloremque harum nulla inventore odit animi perferendis sed eum. Nesciunt ducimus a suscipit facere earum facilis, laboriosam placeat asperiores similique impedit minus voluptatum hic corporis nam error! Optio velit tenetur sed quibusdam minima ex, enim ratione. Dignissimos earum temporibus blanditiis quos animi. Modi at architecto id blanditiis veritatis sit neque aut nam inventore nulla! Exercitationem, dolor reiciendis facilis perspiciatis eligendi vitae quae dicta odio aut, culpa a at facere necessitatibus, rem ipsa reprehenderit veritatis mollitia officiis. Temporibus, quibusdam! Possimus, repellendus tenetur natus eum et, necessitatibus voluptate totam expedita vitae tempora impedit ea? At molestias modi sunt quis minima? Explicabo maiores accusantium, quos dolores iste, illo hic voluptatum in sint inventore saepe nisi deserunt eius exercitationem sit officiis rem nemo tempore laborum iure temporibus sequi voluptate? Odit!

        </footer>
    </div>);
}

export default Home