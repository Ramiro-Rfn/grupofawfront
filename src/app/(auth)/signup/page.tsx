import { SignUpForm } from "./signupForm";

export default function SignPage() {
  return (
    <div className="w-full h-screen flex items-center justify-center">

      <div className="max-w-sm w-full flex-none p-8 bg-gray-200 rounded-md">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Sign In</h2>
        </div>
        <div>
          <SignUpForm/>
        </div>
      </div>

    </div>
  )
}