const Footer = () => {

  return (

    <footer className="bg-indigo-50 border-t-2 border-indigo-200 py-6 mt-12">

      <div className="container mx-auto px-4 text-center">

        <p className="text-indigo-800 font-medium">&copy; {new Date().getFullYear()} ShopHub. All Rights Reserved.</p>

        <p className="text-sm text-indigo-500 mt-2">Made With ❤️</p>

      </div>

    </footer>
    
  );
};

export default Footer;