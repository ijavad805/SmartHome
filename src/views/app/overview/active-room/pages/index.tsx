import { Route, Routes } from "react-router-dom"
import { StatisticsPage } from "./statistics"
import { ActiveRoomMainPage } from "./main"

export const ActiveRoomPage = () => {
    return (
        <Routes>
            <Route path="/" element={<ActiveRoomMainPage />}/>
            <Route path="/statistics" element={<StatisticsPage />}/>
        </Routes>
    )
}