⚡ SysPulse
:Track the pulse of your system in real time.

SysPulse helps engineers and learners easily visualize system performance through clean, real-time insights, without any complex setup or heavy tools.
It turns raw system data into a beautiful, interactive dashboard that feels like watching your machine’s heartbeat in motion.

🔹Why I Built This

In modern IT and DevOps environments, system health visibility is critical.
Teams need to monitor infrastructure performance under load,I built SysPulse mainly as a learning project,to understand how computers manage and monitor their system performance in real time.
I wanted to explore how CPU, memory, disk, and network data can be fetched and displayed in a clean dashboard using modern web technologies. 

🔹Industry Challenges vs. SysPulse Solutions

▪️ Hard to visualize system performance:
 SysPulse provides live CPU, memory, disk, and network graphs that update every second.

▪️Teams need something fast for quick diagnostics:
 SysPulse is perfect for developers, students, and DevOps teams who just want a quick visual check of system performance.

 ▪️ Developers struggle to check system performance while coding:
 SysPulse gives a quick view of your system health, helping you test performance instantly while developing.

 ▪️ No quick way to test CPU or RAM load locally:
  Run SysPulse locally and see how your system reacts to different workloads in real time.

  🔹Key Features

▪️Real-time CPU, Memory, Disk, and Network tracking

▪️Dynamic charts and Tailwind UI

▪️No heavy dependencies: Quick local setup

▪️User-friendly and visually appealing

🔹Tech Stack

🔹Frontend

▪️React.js: Builds the dynamic, interactive user interface.

▪️Tailwind CSS: Provides a clean, responsive, and modern design system.

▪️Vite: Ensures lightning-fast development and hot-reload for React apps.

▪️Recharts: Renders beautiful real-time data charts (CPU, Memory, Disk, Network).


🔹Backend

▪️FastAPI (Python): High-performance API framework that connects frontend and system data.

▪️psutil: Collects real-time system metrics such as CPU load, memory usage, and network I/O.

▪️Uvicorn: Runs the FastAPI app with auto-reload during development.

🔹Tools & Environment

▪️Node.js & npm: For frontend dependencies and build.

▪️Python 3.x: Backend runtime environment.

▪️Any OS (Windows, Linux, macOS): Cross-platform compatibility via psutil.

🔹How SysPulse Works (Step-by-Step)

▪️Backend Monitoring:
FastAPI uses psutil to fetch your system’s real-time CPU, memory, disk, and network stats every few seconds.

▪️API Endpoint Creation:
These metrics are exposed via a REST API endpoint.

▪️Frontend Fetching: 
The React frontend periodically calls this endpoint to retrieve the latest data.

▪️Data Visualization:
The fetched metrics are displayed using cards and charts made with Tailwind + Recharts.
You can instantly see your system’s “pulse”.

▪️Live Auto-Refresh:
The dashboard automatically refreshes every second, showing live updates — just like a real system heartbeat.

 🔹How to Run Locally
 
Step 1: Clone the Repository

git clone  https://github.com/Shriya-23/SysPulse.git   
cd SysPulse

🔹 Step 2: Setup Backend

cd backend

python -m venv venv

venv\Scripts\activate        (For Windows)

OR source venv/bin/activate (For Linux/macOS)

pip install -r requirements.txt

uvicorn main:app --reload

🔹 Step 3: Setup Frontend

cd frontend

npm install

npm run dev

💼 About Me

Hi! I’m Shriya Sharma — a Computer Science student passionate about building practical, data-driven solutions.

I enjoy creating simple, meaningful tools that connect technology, users, and real-world impact.
