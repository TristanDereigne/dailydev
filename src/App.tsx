import "./App.css";
import {Space} from "lucide-react";
import {useEffect, useState} from "react";

function App() {

    const [heightPixelList, setHeightPixelList] = useState<number[]>([2,4])

    const generate8PixelsList = (limit:number) => {
        let result = 4;
        let i = 0;
        let buffer:number[] = []
        while (result < limit) {
            i++;
            result = 8 * i
            buffer.push(result);
        }
        setHeightPixelList(heightPixelList.concat(buffer));
    }

    useEffect(() => {
        generate8PixelsList(2048)
    },[])

    return (
        <main className="w-screen h-screen p-8 bg-gray-800 text-white">
          <section className={"flex flex-col gap-2 bg-white w-full rounded-xl p-4"}>
            <div className={"flex flex-col text-gray-800"}>
                <h1 className={"text-xl font-bold"}>Pixel Space</h1>
                <p className={"italic text-gray-500"}>The 8-point rule is one sentence: every measurable value on your site must be a multiple of 8.</p>
            </div>
            <div className={"text-gray-800"}>
                <div className={"flex gap-1 overflow-x-scroll"}>
                    {heightPixelList.map((el:number) =>
                        <p key={el}>{el}px/</p>
                    )}
                </div>
            </div>
            <div className={"flex justify-end"}>
                <Space color={"black"} width={32} />
            </div>
          </section>
        </main>
      );
}

export default App;
