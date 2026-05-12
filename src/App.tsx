import { createBrowserRouter, Outlet, RouterProvider } from 'react-router';
import Header from './components/Header';
import VillagerList from './components/VillagerList';
import VillagerDetail from './pages/VillagerDetail';

function Layout() {
  return (
    <>
      <Header />
      <main className="w-full max-w-[1126px] mx-auto">
        <Outlet />
      </main>
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <VillagerList /> },
      { path: '/villagers/:name', element: <VillagerDetail /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
