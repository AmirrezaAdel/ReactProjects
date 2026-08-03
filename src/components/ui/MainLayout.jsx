import { Outlet } from 'react-router-dom';
import HomePageAppbar from '../../pages/HomePageAppbar';
const MainLayout = () => {
  return (
    <>
      <HomePageAppbar />
      <main >
        <Outlet />  
      </main>
    </>
  );
};

export default MainLayout;