import { Helmet } from "react-helmet";

function MetaHeader({ title, description }) {
  return (
    <Helmet>
      <title>connect2college</title>
      <meta name="connect2college" content={"connect2college - A comprehensive platform offering personalized education counseling, career advice, and college recommendations to help you find your perfect college match."} />


    <meta property="og:title" content="Cadera Edu" />
    <meta property="og:description" content="Cadera Edu - Find Your Perfect College Match with Cadera Edu Counseling" />
    <meta property="og:image" content="https://del1.vultrobjects.com/connect2college/favicon.jpg" />
    <meta property="og:url" content="https://connect2college.com/" />
    <meta property="og:type" content="website" /> 

    
    </Helmet>
  );
}

export default MetaHeader;
