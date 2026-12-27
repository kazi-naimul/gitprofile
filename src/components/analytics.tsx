import { Helmet } from 'react-helmet-async';

const Analytics = ({ id }: { id: string }) =>
  id ? (
    <Helmet>
      <script
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
      ></script>
      <script>
        {`window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', '${id}');`}
      </script>
    </Helmet>
  ) : null;

export default Analytics;
