const btn=document.getElementById('button')
const userinput=document.getElementById('user-input')
const value=userinput.value

btn.addEventListener('click',async ()=>{
    
    const result=await fetch(`http://api.weatherapi.com/v1/current.json?key=18349e90e75c45c0895134127252511&q=${userinput.value}&aqi=no`)
    .then((data)=>{
        return data.json()
    })
    .then((data)=>{
        if(data.error){
            throw new Error()
        }
        return data
    }).catch(()=>{
        
        alert('Invalid location')
        window.location.reload()
    });
   
    const data=await result
    

    let city_name=document.getElementById('city-name')
    city_name.innerText=(data.location.name)+'  ,  '+(data.location.region)+'  ,  '+(data.location.country)

    const city_temp=document.getElementById('city-temp')
    city_temp.innerText=data.current.temp_c

    const humidity=document.getElementById('humidity')
    humidity.innerText=data.current.humidity

    const wind=document.getElementById('wind')
    wind.innerText=data.current.wind_kph

    const feelslike=document.getElementById('feels-like')
    feelslike.innerText=data.current.feelslike_c

})