import Image from "next/image";

export default function NavBar() {
  return (
    <div>
      <nav>
        <div>
          {/* <Image
            src={logoImg}
            alt="Logo image"
            width={100}
            height={100}
            fill
            loading="eager"
          /> <span className="">MediaHub</span> */}
        </div>
        <div>Sign in</div>
        <div className="">Sign up</div>
      </nav>
    </div>
  );
}
