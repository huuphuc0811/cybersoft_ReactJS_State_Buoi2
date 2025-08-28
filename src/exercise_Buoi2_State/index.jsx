import { useState } from "react"



export default function GlassesModel() {
    const [glassList, setGlassList] = useState(
        [
            {
                "id": 1,
                "price": 30,
                "name": "GUCCI G8850U",
                "url": "./src/image/v1.png",
                "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
            },
            {
                "id": 2,
                "price": 50,
                "name": "GUCCI G8759H",
                "url": "./src/image/v2.png",
                "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
            },
            {
                "id": 3,
                "price": 30,
                "name": "DIOR D6700HQ",
                "url": "./src/image/v3.png",
                "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
            },
            {
                "id": 4,
                "price": 70,
                "name": "DIOR D6005U",
                "url": "./src/image/v4.png",
                "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
            },
            {
                "id": 5,
                "price": 40,
                "name": "PRADA P8750",
                "url": "./src/image/v5.png",
                "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
            },
            {
                "id": 6,
                "price": 60,
                "name": "PRADA P9700",
                "url": "./src/image/v6.png",
                "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
            },
            {
                "id": 7,
                "price": 80,
                "name": "FENDI F8750",
                "url": "./src/image/v7.png",
                "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
            },
            {
                "id": 8,
                "price": 100,
                "name": "FENDI F8500",
                "url": "./src/image/v8.png",
                "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
            },
            {
                "id": 9,
                "price": 60,
                "name": "FENDI F4300",
                "url": "./src/image/v9.png",
                "desc": "Light pink square lenses define these sunglasses, ending with amother of pearl effect tip. "
            }
        ]
    )
    const [changeGlass, setChangeGlassList] = useState("./src/image/v1.png");

    const isChange = (url) => {
        setChangeGlassList(url);
    }
    const renderGlassList = () => {
        return glassList.map((item) => {
            return (
                <li key={item.id}>
                    <button onClick={() => { isChange(item.url) }} className="cursor-pointer border-2 rounded-[20px]">
                        <img width={100} src={item.url} alt="" />
                    </button>
                </li>
            )
        })
    }
    return (
        <div >

            <div className="bg-[url('./src/image/background.jpg')] bg-cover bg-no-repeat bg-center h-screen m-0">
                <div className=" inset-0 bg-gray-500/100 flex items-center justify-center h-20">
                    <h1 className="text-white text-xl font-bold">TRY GLASSES APP ONLINE</h1>
                </div>

                <div className='relative flex justify-center py-10'>
                    <img src="./src/image/model.jpg" alt="" width={200} />
                </div>
                <div className="bg-gray-300 2 w-2/3 mx-auto py-10">
                    <ul className="flex justify-around">
                        {renderGlassList()}
                    </ul>
                </div>
                <div className="absolute g z-100 left-180 top-44.5 ">
                    <img src={changeGlass} alt="" width={95} />
                </div>
            </div>
        </div>
    )
}
