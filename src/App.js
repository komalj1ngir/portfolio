// function App() {
//   return (
//     <div>
//       <h1>hello word</h1>
//       <p>komal jangir!</p>
//       <img src="/logo192.png" alt="Logo" width={300} />
//       <table border={1}>
//         <th colSpan={3}>
//           <td>s.r</td>
//           <td>name</td>
//         </th>
//         <tr>
//           <td>1</td>
//           <td>komal</td>
//         </tr>
//         <tr>
//           <td>2</td>
//           <td>jaya</td>
//         </tr>
//       </table>
//     </div>
//   );
// }



// export default App;


function App() {
  return (
    <div className="max-w-xl mx-auto mt-12 p-8 bg-white shadow-md rounded-lg">
      <div className="flex flex-col items-center">
        <img
          src="./41Brp3Gs6sL._AC_UF1000,1000_QL80_.jpg"
          alt="Profile"
          style={{ width: '50px', height: '50px', borderRadius: '50%' }}
        />
        <h1 className="text-3xl font-bold text-gray-800 mb-1">Komal Jangir</h1>
        <h2 className="text-lg text-teal-600 mb-4">Frontend Developer</h2>
        <p className="text-gray-600 text-center mb-6">
          Hi! I'm Komal, I build web apps using React & Tailwind. Always learning and exploring new technologies.
        </p>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-2">Skills</h3>
        <ul className="list-disc ml-8 text-gray-600">
          <li>React.js</li>
          <li>Tailwind CSS</li>
          <li>HTML, CSS, JavaScript</li>
          <li>API Integration</li>
        </ul>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-2">Projects</h3>
        <ul className="list-disc ml-8 text-gray-600">
          <li>Portfolio website in React & Tailwind</li>
          <li>Simple ToDo List App</li>
        </ul>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">Contact</h3>
        <p className="text-gray-600">Email: komaljangir@email.com</p>
      </div>
    </div>
  );
}

export default App;
