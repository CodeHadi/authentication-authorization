import { SessionWrapper } from "@/components/SessionWrapper";
import SignInPage from "@/components/login/LoginComponent";
import SignoutPage from "@/components/login/SignoutComponents";
import { auth } from "@/app/lib/auth";
export default async function Home() {
    const session = await auth();
    const IsAuthenticated = !session?.user;
    return(
      <div>
        <SessionWrapper>
          {IsAuthenticated ?  <SignInPage/> : <SignoutPage/>} 
        </SessionWrapper>
      </div>
    )
}


