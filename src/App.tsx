import QueryProvider from '@/api/QueryProvider';
import SectionLoader from '@/stories/Common/Loader/Spinner';
import { ToastContainer } from 'react-toastify';
import { Providers } from '@/redux/provider';
import Route from '@/routes';

const PreRoute = () => {
  const loader = false;

  if (!loader) {
    return <Route />;
  }

  return <SectionLoader />;
};

const App = () => {
  return (
    <QueryProvider>
      <Providers>
        <ToastContainer position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
        <PreRoute />
      </Providers>
    </QueryProvider>
  );
};

export default App;
