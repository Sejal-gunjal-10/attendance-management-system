import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LoginForm from "@/components/Login/Login";
import SignupForm from "@/components/Signup/Signup";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left side - Image */}
      <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-screen">
        <div className="absolute inset-0">
          <img
            src="https://th.bing.com/th/id/OIP.uV3gY2AjGaRoydr_h-xmbQHaFj?w=243&h=182&c=7&pcl=292827&r=0&o=5&dpr=1.7&pid=1.7"
            alt="School"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 "></div>
        </div>

        {/* Simple title overlay on the image */}
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="text-center text-white drop-shadow-md">
            <h1 className="text-3xl font-bold">Attendance Management System</h1>
            <p className="mt-2">
              Efficiently manage attendance for your educational institution
            </p>
          </div>
        </div>
      </div>

      {/* Divider line */}
      <div className="hidden   md:block w-px h-full bg-border absolute left-1/2 transform -translate-x-1/2 z-10 "></div>

      {/* Right side - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 relative">
        {/* <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div> */}

        <div className="w-full max-w-md">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Admin Signup</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <LoginForm />
            </TabsContent>
            <TabsContent value="signup">
              <SignupForm />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
