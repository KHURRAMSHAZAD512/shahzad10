const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-6">Welcome to Home Page</h1>

      <div className="flex justify-center gap-6 flex-wrap">
        <img src="/khurram.jpg" alt="Pic 1" className="w-32 rounded-lg shadow-lg" />
        <img src="/khurram.jpg" alt="Pic 2" className="w-32 rounded-lg shadow-lg" />
        <img src="/khurram.jpg" alt="Pic 3" className="w-32 rounded-lg shadow-lg" />
        <img src="/khurram.jpg" alt="Pic 4" className="w-32 rounded-lg shadow-lg" />
      </div>

      <p className="mt-6 text-lg">my name is khurram shahzad ai engineer</p>
    </div>
  );
};

export default Home;
