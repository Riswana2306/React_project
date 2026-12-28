export const learningDays = [
  {
    id: 'day-01',
    label: 'DAY-01',
    navLabel: 'Day-01',
    title: 'React Fundamentals',
    description: 'Vite counter starter, Create React App starter, and practice image assets.',
    path: '/day-01',
    isPrimaryNine: true,
    programs: [
      {
        id: 'first',
        code: 'Program 01',
        name: 'First Vite Counter App',
        source: 'Day1/first/src/App.jsx',
        path: '/day-01/first',
        description: 'Vite + React starter with interactive useState counter.',
      },
      {
        id: 'cra-starter',
        code: 'Program 02',
        name: 'CRA Starter App',
        source: 'Day1/project/src/App.js',
        path: '/day-01/cra-starter',
        description: 'Create React App starter converted from App.js to JSX.',
      },
      {
        id: 'assets-gallery',
        code: 'Program 03',
        name: 'Day-01 Practice Assets',
        source: 'Day1/assetes/ (1.png, 2.png)',
        path: '/day-01/assets-gallery',
        description: 'Reference image assets preserved from Day-01.',
      },
    ],
  },
  {
    id: 'day-02',
    label: 'DAY-02',
    navLabel: 'Day-02',
    title: 'Components & Basic Routing',
    description: 'Multi-page Student Portal with Navbar, Welcome, Student, and Footer.',
    path: '/day-02',
    isPrimaryNine: true,
    programs: [
      {
        id: 'student-portal',
        code: 'Program 01',
        name: 'Student Portal App',
        source: 'Day2/project/src/App.jsx',
        path: '/day-02/student-portal',
        description: 'Reusable components combined with React Router Home, About, and Contact routes.',
      },
    ],
  },
  {
    id: 'day-03',
    label: 'DAY-03',
    navLabel: 'Day-03',
    title: 'Props & Children',
    description: 'Reusable Button variants and styled Card wrapper using props.children.',
    path: '/day-03',
    isPrimaryNine: true,
    programs: [
      {
        id: 'button-props',
        code: 'Program 01',
        name: 'Variant Button Component',
        source: 'Day3/Button/propschild/src/App.jsx',
        path: '/day-03/button-props',
        description: 'Reusable Button component accepting variant and children props.',
      },
      {
        id: 'card-props',
        code: 'Program 02',
        name: 'Reusable Card Component',
        source: 'Day3/propschild/src/App.jsx',
        path: '/day-03/card-props',
        description: 'Styled Card container rendering nested JSX via children prop.',
      },
    ],
  },
  {
    id: 'day-04',
    label: 'DAY-04',
    navLabel: 'Day-04',
    title: 'React Test 1 (PDF)',
    description: 'Assessment PDF resource found inside Day4 folder.',
    path: '/day-04',
    isPrimaryNine: true,
    programs: [
      {
        id: 'react-test-pdf',
        code: 'Resource 01',
        name: 'React Test 1 PDF',
        source: 'Day4/React Test 1.pdf',
        path: '/day-04/react-test-pdf',
        description: 'Embedded PDF viewer and download option for React Test 1.',
      },
    ],
  },
  {
    id: 'day-05',
    label: 'DAY-05',
    navLabel: 'Day-05',
    title: 'Navigation & NavLink',
    description: 'Student Management navbar with active NavLink styling and nested pages.',
    path: '/day-05',
    isPrimaryNine: true,
    programs: [
      {
        id: 'navigate',
        code: 'Program 01',
        name: 'Student Management Navigation',
        source: 'Day5/navigate/src/App.jsx',
        path: '/day-05/navigate',
        description: 'Active NavLink navigation across Home, Students, About, and Contact.',
      },
    ],
  },
  {
    id: 'day-06',
    label: 'DAY-06',
    navLabel: 'Day-06',
    title: 'useNavigate & useParams',
    description: 'Programmatic navigation buttons and dynamic student ID route params.',
    path: '/day-06',
    isPrimaryNine: true,
    programs: [
      {
        id: 'rendering',
        code: 'Program 01',
        name: 'Programmatic Navigation',
        source: 'Day6/rendering/src/App.jsx',
        path: '/day-06/rendering',
        description: 'Next/Back page navigation powered by useNavigate().',
      },
      {
        id: 'student-params',
        code: 'Program 02',
        name: 'Dynamic Route Params (Student ID)',
        source: 'Day6/Task2/student/src/App.jsx',
        path: '/day-06/student-params',
        description: 'Reads :id via useParams() and cycles Student IDs 101 to 103.',
      },
    ],
  },
  {
    id: 'day-07',
    label: 'DAY-07',
    navLabel: 'Day-07',
    title: 'React Hooks Starter',
    description: 'Hooks practice Vite starter featuring useState counter.',
    path: '/day-07',
    isPrimaryNine: true,
    programs: [
      {
        id: 'hooks-starter',
        code: 'Program 01',
        name: 'Hooks Counter Starter',
        source: 'Day7/hooks/src/App.jsx',
        path: '/day-07/hooks-starter',
        description: 'Original Day-07 Vite starter app demonstrating useState counter.',
      },
    ],
  },
  {
    id: 'day-08',
    label: 'DAY-08',
    navLabel: 'Day-08',
    title: 'Arrays & Objects State',
    description: 'Updating object state dynamically with spread syntax (plus commented array CRUD).',
    path: '/day-08',
    isPrimaryNine: true,
    programs: [
      {
        id: 'array-obj',
        code: 'Program 01',
        name: 'Object State Update (Add Email)',
        source: 'Day8/arrayobj/src/App.jsx',
        path: '/day-08/array-obj',
        description: 'Adds Email property to a user object stored in useState.',
      },
    ],
  },
  {
    id: 'day-09',
    label: 'DAY-09',
    navLabel: 'Day-09',
    title: 'CRUD Operations',
    description: 'Insert, edit, update, and delete items in an array using useState.',
    path: '/day-09',
    isPrimaryNine: true,
    programs: [
      {
        id: 'insert-update',
        code: 'Program 01',
        name: 'Insert, Update & Delete List',
        source: 'Day9/insertupdate/src/App.jsx',
        path: '/day-09/insert-update',
        description: 'Full list CRUD using map() and filter() with edit mode toggle.',
      },
    ],
  },
  {
    id: 'day-10',
    label: 'DAY-10',
    navLabel: 'Day-10',
    title: 'React Forms',
    description: 'Controlled multi-field form with live state preview.',
    path: '/day-10',
    isPrimaryNine: false,
    programs: [
      {
        id: 'react-form',
        code: 'Program 01',
        name: 'Controlled React Form',
        source: 'Day10/reactform/src/App.jsx',
        path: '/day-10/react-form',
        description: 'Single state object updated via computed property names.',
      },
    ],
  },
  {
    id: 'day-11',
    label: 'DAY-11',
    navLabel: 'Day-11',
    title: 'Form Grid Practice',
    description: 'Multi-input form adding entries into a responsive card grid (runtime bugs fixed).',
    path: '/day-11',
    isPrimaryNine: false,
    programs: [
      {
        id: 'grid-form',
        code: 'Program 01',
        name: 'Form to Grid Entries',
        source: 'Day11/grid/src/App.jsx',
        path: '/day-11/grid-form',
        description: 'Fixed draft form from Day-11 displaying submitted records in a grid.',
      },
    ],
  },{
    id: 'day-12',
    label: 'DAY-12',
    navLabel: 'Day-11',
    title: 'Form Grid Practice',
    description: 'Multi-input form adding entries into a responsive card grid (runtime bugs fixed).',
    path: '/day-12',
    isPrimaryNine: false,
    programs: [
      {
        id: 'grid-form',
        code: 'Program 01',
        name: 'Form to Grid Entries',
        source: 'Day12/grid/src/App.jsx',
        path: '/day-12/',
        description: 'Fixed draft form from Day-11 displaying submitted records in a grid.',
      },
    ],
  },



 {
    id: 'day-13',
    label: 'DAY-13',
    navLabel: 'Day-13',
    title: 'Form Grid Practice',
    description: 'Multi-input form adding entries into a responsive card grid (runtime bugs fixed).',
    path: '/day-13',
    isPrimaryNine: false,
    programs: [
      {
        id: 'grid-form',
        code: 'Program 01',
        name: 'Form to Grid Entries',
        source: 'Day13/Reactfromhandling.jsx',
        path: '/day-11/grid-form',
        description: 'Fixed draft form from Day-11 displaying submitted records in a grid.',
      },
    ],
  },

   {
    id: 'day-11',
    label: 'DAY-11',
    navLabel: 'Day-11',
    title: 'Form Grid Practice',
    description: 'Multi-input form adding entries into a responsive card grid (runtime bugs fixed).',
    path: '/day-11',
    isPrimaryNine: false,
    programs: [
      {
        id: 'grid-form',
        code: 'Program 01',
        name: 'Form to Grid Entries',
        source: 'Day14/Localstorage/src/App.jsx',
        path: '/day-14/local-form',
        description: 'Fixed draft form from Day-11 displaying submitted records in a grid.',
      },
    ],
  },

   {
    id: 'day-15',
    label: 'DAY-15',
    navLabel: 'Day-15',
    title: 'Form Grid Practice',
    description: 'Multi-input form adding entries into a responsive card grid (runtime bugs fixed).',
    path: '/day-15',
    isPrimaryNine: false,
    programs: [
      {
        id: 'grid-form',
        code: 'Program 01',
        name: 'Form to Grid Entries',
        source: 'Day15/Useeffect/src/App.jsx',
        path: '/day-15/grid-form',
        description: 'Fixed draft form from Day-11 displaying submitted records in a grid.',
      },
    ],
  },
]








export const primaryDays = learningDays.filter((d) => d.isPrimaryNine)
export const extraDays = learningDays.filter((d) => !d.isPrimaryNine)

export function getDayById(dayId) {
  return learningDays.find((d) => d.id === dayId)
}
