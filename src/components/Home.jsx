import { Link } from "react-router";
import Bgimg from "../assets/bg.jpg";
import { Button } from "./Button";

export function Home() {
  return (
    <div
      className="fixed top-0 left-0 w-full h-screen bg-cover bg-center -z-10"
      style={{ backgroundImage: `url(${Bgimg})` }}
    >
      <div className="flex flex-col items-center justify-center h-full text-white">
        <h1 className="text-4xl font-bold">Welcome to the Shop</h1>
            <br />
            <Button color="orange"><Link to='/shop'>Shop Now</Link></Button>
      </div>

    </div>
  );
}