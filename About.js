import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-purple-50 text-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-20">
        
        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 mb-24">
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              About Our Blog
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              A modern MERN blogging platform crafted to share ideas, spark creativity, and connect people worldwide.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -top-6 -right-6 w-72 h-72 bg-gradient-to-tr from-purple-400 to-pink-400 opacity-30 blur-3xl rounded-full"></div>
            <img
              src="https://illustrations.popsy.co/white/blogging.svg"
              alt="Blog Illustration"
              className="relative z-10 w-full max-w-sm mx-auto"
            />
          </div>
        </div>

        {/* Features Section */}
        <section className="mb-24">
          <h2 className="text-4xl font-bold text-center mb-14">
            ✨ Why Choose Our Blog?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                title: "📝 Easy Blog Management",
                desc: "Write, edit, and manage your blogs effortlessly with an intuitive editor.",
              },
              {
                title: "📊 Smart Dashboard",
                desc: "View analytics, manage posts, and customize your profile in one place.",
              },
              {
                title: "🔒 Secure Access",
                desc: "Your data is protected with modern authentication and encryption.",
              },
              {
                title: "🖼 Media Support",
                desc: "Add images and visuals to bring your stories to life.",
              },
              {
                title: "📱 Fully Responsive",
                desc: "Seamless experience across desktop, tablet, and mobile.",
              },
              {
                title: "🎨 Aesthetic UI",
                desc: "Beautiful gradients, hover effects, and a modern design language.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative rounded-2xl bg-white shadow-md border border-gray-100 p-8 transition-all hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition"></div>
                <h3 className="text-xl font-semibold mb-3 relative z-10 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm relative z-10">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-14">⚡ Built With</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-center">
            {[
              "React",
              "React Router",
              "Axios",
              "Tailwind CSS",
              "Node.js",
              "Express",
              "MongoDB",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl bg-white shadow-md border border-gray-100 p-5 hover:shadow-xl hover:border-indigo-400 transition"
              >
                <p className="font-medium text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center pt-10 border-t border-gray-200 text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Blog App. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

export default About;
