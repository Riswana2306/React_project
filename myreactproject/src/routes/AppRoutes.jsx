import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'
import DirectOutputPage from '../pages/DirectOutputPage'

// Direct App.jsx / App.js outputs
import FirstApp from '../components/Day-01/FirstApp'
import CraStarterApp from '../components/Day-01/CraStarterApp'
import Day02PortalApp from '../components/Day-02/Day02PortalApp'
import ButtonPropsApp from '../components/Day-03/ButtonPropsApp'
import CardPropsApp from '../components/Day-03/CardPropsApp'
import ReactTestPdfViewer from '../components/Day-04/ReactTestPdfViewer'
import Day05NavigateApp from '../components/Day-05/Day05NavigateApp'
import RenderingApp from '../components/Day-06/RenderingApp'
import StudentParamsApp from '../components/Day-06/StudentParamsApp'
import HooksStarterApp from '../components/Day-07/HooksStarterApp'
import ArrayObjApp from '../components/Day-08/ArrayObjApp'
import InsertUpdateApp from '../components/Day-09/InsertUpdateApp'
import ReactFormApp from '../components/Day-10/ReactFormApp'
import GridApp from '../components/Day-11/GridApp'
import Filetask from '../components/Day-12/Filetask'
import Useeffect from '../components/Day-15/Useeffect'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route
          path="day-01"
          element={
            <DirectOutputPage title="Day-01">
              <FirstApp />
              <CraStarterApp />
            </DirectOutputPage>
          }
        />

        <Route
          path="day-02"
          element={
            <DirectOutputPage title="Day-02">
              <Day02PortalApp />
            </DirectOutputPage>
          }
        />

        <Route
          path="day-03"
          element={
            <DirectOutputPage title="Day-03">
              <ButtonPropsApp />
              <CardPropsApp />
            </DirectOutputPage>
          }
        />

        <Route
          path="day-04"
          element={
            <DirectOutputPage title="Day-04">
              <ReactTestPdfViewer />
            </DirectOutputPage>
          }
        />

        <Route
          path="day-05"
          element={
            <DirectOutputPage title="Day-05">
              <Day05NavigateApp />
            </DirectOutputPage>
          }
        />

        <Route
          path="day-06"
          element={
            <DirectOutputPage title="Day-06">
              <RenderingApp />
              <StudentParamsApp />
            </DirectOutputPage>
          }
        />

        <Route
          path="day-07"
          element={
            <DirectOutputPage title="Day-07">
              <HooksStarterApp />
            </DirectOutputPage>
          }
        />

        <Route
          path="day-08"
          element={
            <DirectOutputPage title="Day-08">
              <ArrayObjApp />
            </DirectOutputPage>
          }
        />

        <Route
          path="day-09"
          element={
            <DirectOutputPage title="Day-09">
              <InsertUpdateApp />
            </DirectOutputPage>
          }
        />

        <Route
          path="day-10"
          element={
            <DirectOutputPage title="Day-10">
              <ReactFormApp />
            </DirectOutputPage>
          }
        />

        <Route
          path="day-11"
          element={
            <DirectOutputPage title="Day-11">
              <GridApp />
            </DirectOutputPage>
          }
        />

         <Route
          path="day-12"
          element={
            <DirectOutputPage title="Day-12">
              <Filetask/>
            </DirectOutputPage>
          }
        />


         <Route
          path="day-13"
          element={
            <DirectOutputPage title="Day-12">
              <Filetask/>
            </DirectOutputPage>
          }
        />
         <Route
          path="day-14"
          element={
            <DirectOutputPage title="Day-12">
              <Filetask/>
            </DirectOutputPage>
          }
        />
         <Route
          path="day-15"
          element={
            <DirectOutputPage title="Day-15">
              <Useeffect/>
            </DirectOutputPage>
          }
        />



        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
