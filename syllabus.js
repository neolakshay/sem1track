// One line per PDF checkbox, one blank line between units.
function subject(code, name, text) {
  const units = text.trim().split('\n\n').map((block, u) =>
    block.split('\n').map((label, i) => ({ id: `${code}-${u}-${i}`, label }))
  );
  return { code, name, units, topics: units.flat() };
}

const subjects = [
subject('PPS', 'Programming for Problem Solving', `
Structure of a C program
Basic data types (int, char, float, double, bool, fixed-width integers)
Declarations and initializations
Constants using const and #define
Operators and expressions (arithmetic, relational, logical, bitwise, assignment, conditional, increment/decrement)
Type conversions (implicit, explicit casting)
Input/output (printf, scanf, format specifiers)
Compound statements (blocks)
Conditional statements (if, if-else, else-if, switch)
Loops (while, do-while, for, infinite loops, early exit)
break, continue, goto, return
Algorithm development including flowcharts, pseudocode representation
Tracing and dry run, structured programming
C89, C99, C11 and C23 extensions and usage

Function declaration, definition, and invocation
Argument passing (by value, recursion)
Inline functions and macro functions
Storage classes (auto, static, extern, register, thread_local)
Scope and lifetime of variables
Header files and modular program design
One- and two-dimensional arrays (declaration, access, memory layout)
Bubble sort, selection sort, insertion sort, linear and binary search
String input/output (gets, puts, fgets, fputs)
Standard string manipulation (strlen, strcpy, strcat, strcmp, etc.)
Arrays of strings
Command-line arguments
Root finding of a positive floating point number

Structures (struct definition, nested structures, array of structures, pointer to structures)
Unions (union, use-cases, memory layout)
Enumerated types (enum, typedef enum)
Bit fields
Memory layout and alignment
Pointers (declaration, dereferencing, pointer arithmetic, arrays vs pointers, pointer to pointer)
Dynamic memory allocation (malloc, calloc, realloc, free)
Memory leak prevention
NULL and null pointer checks
Compound literals
Representation and Arithmetic on polynomials with floating point coefficients
Matrices and arithmetic operations on them (addition, subtraction and multiplication)
File I/O (opening, closing, reading, writing text and binary files, fopen, fclose, fprintf, fscanf, fread, fwrite, fgets, fputs)
Error handling using errno
Command-line parameters

Abstract Data Types (ADTs)
Singly and doubly linked lists
Stack (array and linked list implementation)
Infix-to-postfix conversion
Parenthesis balancing
Queue (linear, circular, priority) (array and linked list implementation)
Traversal, insertion, deletion in lists
Binary tree basics (creation, inorder, preorder, postorder traversal)
Function pointers
Pointers to arrays and functions
Idea of Generic code using macros
_Generic for type-generic programming
Assertions and diagnostics (assert, _Static_assert)
Safer macros and expressions
Forward declaration
Program segmentation
Header hygiene
recursion
`),
subject('Elec', 'Basic Electrical Engineering', `
Electric charge, current, voltage, energy, power
Independent and dependent sources
Ohm’s law
Series and parallel resistors
Voltage and current division
Ideal and real circuit elements
Source transformations
Kirchhoff’s current law
Kirchhoff’s voltage law
Basic circuit modeling
Practical resistor behavior
Power calculations in resistive circuits

Nodal analysis
Mesh analysis
Linearity and superposition theorem
Thevenin’s theorem
Norton’s theorem
Maximum power transfer theorem
Circuit simplification strategies
Controlled sources in analysis
Transient analysis of first-order circuits
Natural and step response of RL circuits
Natural and step response of RC circuits

Sinusoidal signals and phasors
Impedance and admittance in frequency domain
Node and mesh analysis in phasor domain
Power in AC circuits
Average and reactive power
Complex power
Power factor and correction
Resonance in series and parallel RLC circuits
Balanced three-phase circuits
Phase sequence
Line and phase quantities
Power in three-phase loads

Magnetic circuits
Faraday’s and Lenz’s laws
Inductance and mutual inductance
Ideal transformer model
Introduction to real transformer behavior
Energy conversion principles
Operating principles of DC machines
Types and characteristics of DC motors and generators
Basic concepts of three-phase induction motors
Concept of torque and slip
Circuit protection devices
Electrical safety and grounding
Power systems overview for digital infrastructure
Energy auditing and efficiency principles
`),
subject('Eng. Phy', 'Engineering Physics', `
Physical quantities
Scalars and vectors
Vector algebra
Coordinate systems
Reference frames
Newton's laws of motion
Equations of motion
Motion in one and two dimensions
Projectile motion
Circular motion
Applications of Newton's laws
Forces in nature
Frictional forces
Constraints and constraint forces
Motion in polar coordinates
Introduction to cylindrical and spherical coordinate systems

Work done by a force
Kinetic and potential energy
Conservative and non-conservative forces
Potential energy functions
Relation between force and potential energy
Equipotential surfaces
Conservation of mechanical energy
Linear momentum and impulse
Conservation of momentum
Angular momentum and torque
Conservation of angular momentum
Central forces
Planetary motion
Kepler's laws
Satellite motion and basic orbital applications

Simple harmonic motion
Differential equation of harmonic oscillator
Energy of harmonic oscillator
Mechanical oscillators
Examples of oscillatory systems
Damped oscillations
Over-damped, critically damped and under-damped systems
Forced oscillations
Resonance
Quality factor
Engineering applications of vibration and resonance
Non-inertial reference frames
Rotating frames
Centripetal and Coriolis forces
Applications of Coriolis effect

Centre of mass
Motion of rigid bodies
Translational and rotational motion
Moment of inertia
Radius of gyration
Parallel and perpendicular axis theorems
Torque
Angular momentum
Rotational kinetic energy
Rolling motion
Gyroscopic effects
Introduction to three-dimensional rigid body motion and engineering applications
`),
subject('Engg. Mech', 'Engineering Mechanics', `
Force System: Introduction, force, principle of transmissibility of force, resultant of a force system, resolution of a force
Moment of force about a line
Varignon’s theorem
Couple, resolution of force into force and a couple
Properties of couple and their application to engineering problems
Equilibrium: Force body diagram, equations of equilibrium and their applications to engineering problems
Equilibrium of two force and three force members

Structure: Plane truss, perfect and imperfect truss
Assumptions in the truss analysis
Analysis of perfect plane trusses by the method of joints, method of section and graphical method
Friction: Static and Kinetic friction, laws of dry friction
Co-efficient of friction
Angle of friction, angle of repose, cone of friction, frictional lock
Friction in flat pivot and collar bearing
Friction in flat belts

Kinematics of Particles: Rectilinear motion, plane curvilinear motion, rectangular coordinates, normal and tangential coordinates
Kinetics of Particles: Equation of motion, rectilinear motion and curvilinear motion
Work-energy equation, conservation of energy
Concept of impulse and momentum, conservation of momentum
Impact of bodies, co-efficient of restitution, loss of energy during impact

Kinematics of Rigid Bodies: Concept of rigid body, types of rigid body motion, absolute motion
Introduction to relative velocity, relative acceleration (Corioli’s component excluded) and instantaneous center of zero velocity
Velocity and acceleration
Kinetics of Rigid Bodies: Equation of motion, translatory motion and fixed axis rotation
Application of work energy principles to rigid bodies, conservation of energy
`),
subject('SMT', 'System Modelling Techniques', `
Functions of several variables
Partial derivatives
Chain rule
Differentiation of implicit functions
Exact differentials
Jacobians and transformation of coordinates
Taylor's and Maclaurin's series
Maxima, minima and saddle points
Method of Lagrange multipliers
Differentiation under the integral sign
Ordinary differential equations: Basic concepts
Geometrical interpretation of first-order differential equations
Direction fields
Euler's method
Separable differential equations
Exact differential equations
Integrating factors
Linear differential equations
Bernoulli equation
Orthogonal trajectories, Applications

Higher-order linear differential equations with constant coefficients
Differential operator method
Euler–Cauchy equations
Wronskian
Method of variation of parameters
Free oscillations of mass–spring systems
Power series solution of ordinary differential equations
Bessel's equation and Bessel functions of the first kind
Legendre's equation and Legendre polynomials
Recurrence relations and important properties
Gamma and Beta functions and their properties

Matrices and determinants
Gauss elimination
Gauss–Jordan elimination
Rank of a matrix
Linear independence
Vector spaces
Systems of linear equations
Existence and uniqueness of solutions
Cramer's rule
Eigenvalues and eigenvectors
Symmetric, skew-symmetric and orthogonal matrices
Eigenbases
Matrix diagonalization
Quadratic forms
Gram–Schmidt orthogonalization
Cayley–Hamilton theorem (without proof)
LU decomposition and Cholesky decomposition with engineering applications

Vector and scalar point functions
Space curves
Arc length
Curvature
Gradient
Directional derivative
Divergence
Curl
Line integrals
Path independence
Double and triple integrals
Surface integrals
Green's theorem
Gauss divergence theorem
Stokes' theorem
Engineering applications
`)
];
