import React, { useState, useEffect, createContext, useContext } from 'react';
import { Calendar, Clock, Users, Stethoscope, Shield, Menu, X, CheckCircle, XCircle, User, LogIn, UserPlus, Home, Phone, Mail, MapPin, Star, ChevronRight, Heart, Activity } from 'lucide-react';

// Types
interface User {
  id: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  age?: number;
  gender?: string;
  mobile?: string;
  specialization?: string;
  experience?: string;
}

interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  status: 'pending' | 'approved' | 'cancelled' | 'completed';
  createdAt: string;
}

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  email: string;
  mobile: string;
}

// Auth Context
const AuthContext = createContext<{
  user: User | null;
  login: (email: string, password: string, role: string) => boolean;
  register: (userData: any) => boolean;
  logout: () => void;
}>({
  user: null,
  login: () => false,
  register: () => false,
  logout: () => {},
});

// Components
const Button = ({ children, onClick, className = '', variant = 'primary', disabled = false, type = 'button' }: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white',
    secondary: 'bg-gray-100 hover:bg-gray-200 text-gray-800',
    danger: 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white',
    success: 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

const Input = ({ label, type = 'text', value, onChange, placeholder = '', required = false }: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
    />
  </div>
);

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${className}`}>
    {children}
  </div>
);

// Landing Page Component
const LandingPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md fixed w-full top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">MediCare Plus</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">Home</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors">Services</a>
              <a href="#doctors" className="text-gray-700 hover:text-blue-600 transition-colors">Doctors</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
              <Button onClick={() => onNavigate('login')} className="ml-4">
                <LogIn className="h-4 w-4 mr-2" />
                Login
              </Button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#home" className="block px-3 py-2 text-gray-700">Home</a>
              <a href="#services" className="block px-3 py-2 text-gray-700">Services</a>
              <a href="#doctors" className="block px-3 py-2 text-gray-700">Doctors</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700">Contact</a>
              <Button onClick={() => onNavigate('login')} className="mt-2 w-full">Login</Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Your Health is Our
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600"> Priority</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Book appointments with top specialists, manage your health records, and get the best medical care with our modern healthcare platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button onClick={() => onNavigate('register')} className="text-lg">
                  <UserPlus className="h-5 w-5 mr-2" />
                  Book Appointment Now
                </Button>
                <Button variant="secondary" className="text-lg">
                  Learn More
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 animate-float">
                <div className="bg-gradient-to-br from-blue-100 to-teal-100 rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="bg-white rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <Stethoscope className="h-6 w-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <h3 className="font-semibold text-gray-900">Dr. Om Jain</h3>
                        <p className="text-gray-600">Cardiologist</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        Available Today
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="h-4 w-4 mr-2" />
                        10:00 AM - 6:00 PM
                      </div>
                      <div className="flex items-center text-sm text-yellow-600">
                        <Star className="h-4 w-4 mr-1 fill-current" />
                        4.9 Rating
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-200 rounded-full animate-bounce opacity-70"></div>
              <div className="absolute -bottom-8 -left-4 w-16 h-16 bg-teal-200 rounded-full animate-pulse opacity-70"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Comprehensive healthcare solutions for your well-being</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Calendar, title: 'Easy Booking', desc: 'Book appointments with just a few clicks' },
              { icon: Users, title: 'Expert Doctors', desc: 'Access to certified specialists' },
              { icon: Shield, title: 'Secure Records', desc: 'Your data is safe and encrypted' }
            ].map((service, index) => (
              <Card key={index} className="p-6 text-center hover:bg-blue-50">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-8 w-8 text-blue-400" />
                <span className="text-xl font-bold">MediCare Plus</span>
              </div>
              <p className="text-gray-400">Your trusted partner in healthcare management.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-400">
                <div className="flex items-center"><Phone className="h-4 w-4 mr-2" />+91 9876543210</div>
                <div className="flex items-center"><Mail className="h-4 w-4 mr-2" />info@medicareplus.com</div>
                <div className="flex items-center"><MapPin className="h-4 w-4 mr-2" />Mumbai, Maharashtra</div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#services" className="block text-gray-400 hover:text-white transition-colors">Services</a>
                <a href="#doctors" className="block text-gray-400 hover:text-white transition-colors">Doctors</a>
                <a href="#contact" className="block text-gray-400 hover:text-white transition-colors">Contact</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 mt-8 text-center text-gray-400">
            <p>&copy; 2025 MediCare Plus. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

// Login Page Component
const LoginPage = ({ onNavigate, onLogin }: { onNavigate: (page: string) => void; onLogin: (email: string, password: string, role: string) => Promise<boolean> }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const success = await onLogin(email, password, role);
    if (!success) {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="p-8">
          <div className="text-center mb-6">
            <Heart className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-gray-600 mt-2">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <Input
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="Enter your email"
              required
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="Enter your password"
              required
            />

            <Button type="submit" className="w-full mb-4">
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          </form>

          <div className="text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => onNavigate('register')}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign up as Patient
              </button>
            </p>
            <p className="text-gray-600 mt-2">
              Are you a doctor?{' '}
              <button
                onClick={() => onNavigate('doctor-signup')}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Register as Doctor
              </button>
            </p>
            <button
              onClick={() => onNavigate('home')}
              className="text-gray-500 hover:text-gray-700 mt-2 block mx-auto"
            >
              Back to Home
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

// Doctor Signup Page Component
const DoctorSignupPage = ({ onNavigate, onRegister }: { onNavigate: (page: string) => void; onRegister: (userData: any) => Promise<boolean> }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    specialization: '',
    experience: '',
    mobile: '',
    qualifications: '',
    hospital: '',
    consultationFee: ''
  });
  const [error, setError] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password || !formData.specialization || 
        !formData.experience || !formData.mobile || !formData.qualifications || !formData.hospital || !formData.consultationFee) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const success = await onRegister({
      ...formData,
      role: 'doctor',
      experience: formData.experience,
      consultationFee: parseFloat(formData.consultationFee)
    });

    if (success) {
      onNavigate('doctor-dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="p-8">
          <div className="text-center mb-6">
            <Stethoscope className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900">Doctor Registration</h2>
            <p className="text-gray-600 mt-2">Join our medical team</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={formData.name}
                onChange={(value) => handleInputChange('name', value)}
                placeholder="Dr. Your Name"
                required
              />
              
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(value) => handleInputChange('email', value)}
                placeholder="doctor@clinic.com"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Password"
                type="password"
                value={formData.password}
                onChange={(value) => handleInputChange('password', value)}
                placeholder="Create a password"
                required
              />
              
              <Input
                label="Confirm Password"
                type="password"
                value={formData.confirmPassword}
                onChange={(value) => handleInputChange('confirmPassword', value)}
                placeholder="Confirm your password"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Specialization"
                value={formData.specialization}
                onChange={(value) => handleInputChange('specialization', value)}
                placeholder="e.g., Cardiologist, Neurologist"
                required
              />
              
              <Input
                label="Experience"
                value={formData.experience}
                onChange={(value) => handleInputChange('experience', value)}
                placeholder="e.g., 10 years"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Mobile Number"
                type="tel"
                value={formData.mobile}
                onChange={(value) => handleInputChange('mobile', value)}
                placeholder="+91 9876543210"
                required
              />
              
              <Input
                label="Consultation Fee (₹)"
                type="number"
                value={formData.consultationFee}
                onChange={(value) => handleInputChange('consultationFee', value)}
                placeholder="500"
                required
              />
            </div>

            <Input
              label="Hospital/Clinic Name"
              value={formData.hospital}
              onChange={(value) => handleInputChange('hospital', value)}
              placeholder="ABC Medical Center"
              required
            />

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Qualifications</label>
              <textarea
                value={formData.qualifications}
                onChange={(e) => handleInputChange('qualifications', e.target.value)}
                placeholder="MBBS, MD, etc."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none"
                required
              />
            </div>

            <Button type="submit" className="w-full mb-4">
              <Stethoscope className="h-4 w-4 mr-2" />
              Register as Doctor
            </Button>
          </form>

          <div className="text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <button
                onClick={() => onNavigate('login')}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign In
              </button>
            </p>
            <button
              onClick={() => onNavigate('home')}
              className="text-gray-500 hover:text-gray-700 mt-2 block mx-auto"
            >
              Back to Home
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

// Registration Page Component
const RegistrationPage = ({ onNavigate, onRegister }: { onNavigate: (page: string) => void; onRegister: (userData: any) => Promise<boolean> }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password || !formData.age || !formData.gender || !formData.mobile) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const success = await onRegister({
      ...formData,
      role: 'patient',
      age: parseInt(formData.age)
    });

    if (success) {
      onNavigate('patient-dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="p-8">
          <div className="text-center mb-6">
            <UserPlus className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
            <p className="text-gray-600 mt-2">Join us as a patient</p>
          </div>

          <form onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            <Input
              label="Full Name"
              value={formData.name}
              onChange={(value) => handleInputChange('name', value)}
              placeholder="Enter your full name"
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Age"
                type="number"
                value={formData.age}
                onChange={(value) => handleInputChange('age', value)}
                placeholder="Age"
                required
              />
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={(value) => handleInputChange('email', value)}
              placeholder="Enter your email"
              required
            />

            <Input
              label="Mobile Number"
              type="tel"
              value={formData.mobile}
              onChange={(value) => handleInputChange('mobile', value)}
              placeholder="Enter your mobile number"
              required
            />

            <Input
              label="Password"
              type="password"
              value={formData.password}
              onChange={(value) => handleInputChange('password', value)}
              placeholder="Create a password"
              required
            />

            <Input
              label="Confirm Password"
              type="password"
              value={formData.confirmPassword}
              onChange={(value) => handleInputChange('confirmPassword', value)}
              placeholder="Confirm your password"
              required
            />

            <Button type="submit" className="w-full mb-4">
              <UserPlus className="h-4 w-4 mr-2" />
              Create Account
            </Button>
          </form>

          <div className="text-center">
            <p className="text-gray-600">
              Already have an account?{' '}
              <button
                onClick={() => onNavigate('login')}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Sign In
              </button>
            </p>
            <button
              onClick={() => onNavigate('home')}
              className="text-gray-500 hover:text-gray-700 mt-2 block mx-auto"
            >
              Back to Home
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

// Patient Dashboard Component
const PatientDashboard = ({ user, onNavigate, onLogout }: { user: User; onNavigate: (page: string) => void; onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState('book-appointment');
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const savedAppointments = localStorage.getItem('appointments');
    if (savedAppointments) {
      const allAppointments = JSON.parse(savedAppointments);
      setAppointments(allAppointments.filter((apt: Appointment) => apt.patientId === user.id));
    }
  }, [user.id]);

  const BookAppointmentTab = () => {
    const [formData, setFormData] = useState({
      doctorId: '',
      date: '',
      time: '',
      reason: ''
    });
    const [doctors, setDoctors] = useState<Doctor[]>([]);

    useEffect(() => {
      const savedDoctors = localStorage.getItem('doctors');
      if (savedDoctors) {
        setDoctors(JSON.parse(savedDoctors));
      } else {
        // Default doctors
        const defaultDoctors = [
          { id: '1', name: 'Dr. Om Jain', specialization: 'Cardiologist', experience: '10 years', email: 'om@clinic.com', mobile: '+91 9876543211' },
          { id: '2', name: 'Dr. Ritesh Bindu', specialization: 'Neurologist', experience: '25 years', email: 'ritesh@clinic.com', mobile: '+91 9876543212' },
          { id: '3', name: 'Dr. Priya Sharma', specialization: 'Dermatologist', experience: '12 years', email: 'priya@clinic.com', mobile: '+91 9876543213' },
          { id: '4', name: 'Dr. Siddhnat Bora', specialization: 'Orthopedic', experience: '15 years', email: 'siddhnat@clinic.com', mobile: '+91 9876543214' }
        ];
        localStorage.setItem('doctors', JSON.stringify(defaultDoctors));
        setDoctors(defaultDoctors);
      }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      if (!formData.doctorId || !formData.date || !formData.time || !formData.reason) {
        alert('Please fill in all fields');
        return;
      }

      const selectedDoctor = doctors.find(d => d.id === formData.doctorId);
      if (!selectedDoctor) return;

      const newAppointment: Appointment = {
        id: Date.now().toString(),
        patientId: user.id,
        doctorId: formData.doctorId,
        patientName: user.name,
        doctorName: selectedDoctor.name,
        date: formData.date,
        time: formData.time,
        reason: formData.reason,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      const savedAppointments = localStorage.getItem('appointments');
      const allAppointments = savedAppointments ? JSON.parse(savedAppointments) : [];
      allAppointments.push(newAppointment);
      localStorage.setItem('appointments', JSON.stringify(allAppointments));

      setAppointments(prev => [...prev, newAppointment]);
      setFormData({ doctorId: '', date: '', time: '', reason: '' });
      alert('Appointment booked successfully!');
    };

    return (
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-6">Book New Appointment</h3>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Doctor</label>
            <select
              value={formData.doctorId}
              onChange={(e) => setFormData(prev => ({ ...prev, doctorId: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="">Choose a doctor</option>
              {doctors.map(doctor => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialization}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Date"
              type="date"
              value={formData.date}
              onChange={(value) => setFormData(prev => ({ ...prev, date: value }))}
              required
            />
            
            <Input
              label="Time"
              type="time"
              value={formData.time}
              onChange={(value) => setFormData(prev => ({ ...prev, time: value }))}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Reason for Visit</label>
            <textarea
              value={formData.reason}
              onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
              placeholder="Describe your symptoms or reason for visit"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 resize-none"
              required
            />
          </div>

          <Button type="submit" className="w-full">
            <Calendar className="h-4 w-4 mr-2" />
            Book Appointment
          </Button>
        </form>
      </Card>
    );
  };

  const MyAppointmentsTab = () => (
    <div>
      <h3 className="text-xl font-semibold mb-6">My Appointments</h3>
      
      {appointments.length === 0 ? (
        <Card className="p-8 text-center">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No appointments found. Book your first appointment!</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {appointments.map(appointment => (
            <Card key={appointment.id} className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{appointment.doctorName}</h4>
                  <div className="flex items-center text-gray-600 mt-2 space-x-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {appointment.date}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {appointment.time}
                    </div>
                  </div>
                  <p className="text-gray-700 mt-2">{appointment.reason}</p>
                </div>
                <div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    appointment.status === 'approved' ? 'bg-green-100 text-green-800' :
                    appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">MediCare Plus</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-600" />
                <span className="text-gray-700">Welcome, {user.name}</span>
              </div>
              <Button onClick={onLogout} variant="secondary">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <Card className="p-4">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('book-appointment')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'book-appointment' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Calendar className="h-4 w-4 inline mr-2" />
                  Book Appointment
                </button>
                <button
                  onClick={() => setActiveTab('my-appointments')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'my-appointments' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Clock className="h-4 w-4 inline mr-2" />
                  My Appointments
                </button>
              </nav>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {activeTab === 'book-appointment' && <BookAppointmentTab />}
            {activeTab === 'my-appointments' && <MyAppointmentsTab />}
          </div>
        </div>
      </div>
    </div>
  );
};

// Doctor Dashboard Component
const DoctorDashboard = ({ user, onLogout }: { user: User; onLogout: () => void }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const savedAppointments = localStorage.getItem('appointments');
    if (savedAppointments) {
      const allAppointments = JSON.parse(savedAppointments);
      setAppointments(allAppointments.filter((apt: Appointment) => apt.doctorId === user.id));
    }
  }, [user.id]);

  const updateAppointmentStatus = (appointmentId: string, status: 'approved' | 'cancelled') => {
    const savedAppointments = localStorage.getItem('appointments');
    if (savedAppointments) {
      const allAppointments = JSON.parse(savedAppointments);
      const updatedAppointments = allAppointments.map((apt: Appointment) => 
        apt.id === appointmentId ? { ...apt, status } : apt
      );
      localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
      setAppointments(updatedAppointments.filter((apt: Appointment) => apt.doctorId === user.id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">MediCare Plus - Doctor Portal</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Stethoscope className="h-5 w-5 text-gray-600" />
                <span className="text-gray-700">Dr. {user.name}</span>
              </div>
              <Button onClick={onLogout} variant="secondary">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Appointment Requests</h1>
          <p className="text-gray-600 mt-2">Manage your patient appointments</p>
        </div>

        {appointments.length === 0 ? (
          <Card className="p-8 text-center">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No appointments scheduled yet.</p>
          </Card>
        ) : (
          <div className="space-y-6">
            {appointments.map(appointment => (
              <Card key={appointment.id} className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{appointment.patientName}</h3>
                        <div className="flex items-center text-gray-600 space-x-4">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {appointment.date}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {appointment.time}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-2">Reason for Visit:</h4>
                      <p className="text-gray-700">{appointment.reason}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2 ml-6">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      appointment.status === 'approved' ? 'bg-green-100 text-green-800' :
                      appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </span>
                    
                    {appointment.status === 'pending' && (
                      <div className="flex space-x-2">
                        <Button
                          onClick={() => updateAppointmentStatus(appointment.id, 'approved')}
                          variant="success"
                          className="text-sm px-4 py-2"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                          variant="danger"
                          className="text-sm px-4 py-2"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Admin Dashboard Component
const AdminDashboard = ({ user, onLogout }: { user: User; onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState('manage-doctors');
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  
  const [doctorForm, setDoctorForm] = useState({
    name: '',
    specialization: '',
    experience: '',
    email: '',
    mobile: '',
    password: ''
  });

  // Reset form when showAddDoctor changes
  useEffect(() => {
    if (!showAddDoctor) {
      setDoctorForm({
        name: '',
        specialization: '',
        experience: '',
        email: '',
        mobile: '',
        password: ''
      });
    }
  }, [showAddDoctor]);

  useEffect(() => {
    // Load doctors
    const savedDoctors = localStorage.getItem('doctors');
    if (savedDoctors) {
      setDoctors(JSON.parse(savedDoctors));
    } else {
      const defaultDoctors = [
        { id: '1', name: 'Dr. Om Jain', specialization: 'Cardiologist', experience: '10 years', email: 'om@clinic.com', mobile: '+91 9876543211' },
        { id: '2', name: 'Dr. Michael Chen', specialization: 'Neurologist', experience: '8 years', email: 'michael@clinic.com', mobile: '+91 9876543212' },
        { id: '3', name: 'Dr. Priya Sharma', specialization: 'Dermatologist', experience: '12 years', email: 'priya@clinic.com', mobile: '+91 9876543213' },
        { id: '4', name: 'Dr. James Wilson', specialization: 'Orthopedic', experience: '15 years', email: 'james@clinic.com', mobile: '+91 9876543214' }
      ];
      localStorage.setItem('doctors', JSON.stringify(defaultDoctors));
      setDoctors(defaultDoctors);
    }

    // Load appointments
    const savedAppointments = localStorage.getItem('appointments');
    if (savedAppointments) {
      setAppointments(JSON.parse(savedAppointments));
    }
  }, []);

  const handleAddDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!doctorForm.name || !doctorForm.specialization || !doctorForm.experience || !doctorForm.email || !doctorForm.mobile || !doctorForm.password) {
      alert('Please fill in all fields');
      return;
    }

    const newDoctor: Doctor = {
      id: Date.now().toString(),
      ...doctorForm
    };

    const updatedDoctors = [...doctors, newDoctor];
    setDoctors(updatedDoctors);
    localStorage.setItem('doctors', JSON.stringify(updatedDoctors));
    
    setShowAddDoctor(false);
    alert('Doctor added successfully!');
  };

  const handleDeleteDoctor = (doctorId: string) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      const updatedDoctors = doctors.filter(d => d.id !== doctorId);
      setDoctors(updatedDoctors);
      localStorage.setItem('doctors', JSON.stringify(updatedDoctors));
    }
  };

  const ManageDoctorsTab = () => (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Manage Doctors</h3>
        <Button onClick={() => setShowAddDoctor(true)}>
          <UserPlus className="h-4 w-4 mr-2" />
          Add New Doctor
        </Button>
      </div>

      {showAddDoctor && (
        <Card className="p-6 mb-6">
          <h4 className="text-lg font-semibold mb-4">Add New Doctor</h4>
          <form onSubmit={handleAddDoctor} key={showAddDoctor ? 'add-doctor-form' : 'closed'}>
            <div className="grid grid-cols-2 gap-4">
              <Input
                key="doctor-name"
                label="Name"
                value={doctorForm.name}
                onChange={(value) => setDoctorForm(prev => ({ ...prev, name: value }))}
                placeholder="Doctor's name"
                required
              />
              <Input
                key="doctor-specialization"
                label="Specialization"
                value={doctorForm.specialization}
                onChange={(value) => setDoctorForm(prev => ({ ...prev, specialization: value }))}
                placeholder="e.g., Cardiologist"
                required
              />
              <Input
                key="doctor-experience"
                label="Experience"
                value={doctorForm.experience}
                onChange={(value) => setDoctorForm(prev => ({ ...prev, experience: value }))}
                placeholder="e.g., 10 years"
                required
              />
              <Input
                key="doctor-email"
                label="Email"
                type="email"
                value={doctorForm.email}
                onChange={(value) => setDoctorForm(prev => ({ ...prev, email: value }))}
                placeholder="doctor@clinic.com"
                required
              />
            </div>
            <Input
              key="doctor-mobile"
              label="Mobile"
              value={doctorForm.mobile}
              onChange={(value) => setDoctorForm(prev => ({ ...prev, mobile: value }))}
              placeholder="+91 9876543210"
              required
            />
            <Input
              key="doctor-password"
              label="Password"
              type="password"
              value={doctorForm.password}
              onChange={(value) => setDoctorForm(prev => ({ ...prev, password: value }))}
              placeholder="Create a password"
              required
            />
            <div className="flex space-x-4">
              <Button type="submit">Add Doctor</Button>
              <Button variant="secondary" onClick={() => setShowAddDoctor(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {doctors.map(doctor => (
          <Card key={doctor.id} className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-lg font-semibold text-gray-900">{doctor.name}</h4>
                <p className="text-blue-600 font-medium">{doctor.specialization}</p>
                <p className="text-gray-600 mt-2">Experience: {doctor.experience}</p>
                <div className="mt-3 space-y-1 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-2" />
                    {doctor.email}
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2" />
                    {doctor.mobile}
                  </div>
                </div>
              </div>
              <Button
                onClick={() => handleDeleteDoctor(doctor.id)}
                variant="danger"
                className="text-sm px-3 py-2"
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  const ViewAllAppointmentsTab = () => (
    <div>
      <h3 className="text-xl font-semibold mb-6">All Appointments</h3>
      
      {appointments.length === 0 ? (
        <Card className="p-8 text-center">
          <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No appointments found.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {appointments.map(appointment => (
            <Card key={appointment.id} className="p-6">
              <div className="grid md:grid-cols-4 gap-4 items-center">
                <div>
                  <h4 className="font-semibold text-gray-900">{appointment.patientName}</h4>
                  <p className="text-gray-600">Patient</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{appointment.doctorName}</h4>
                  <p className="text-gray-600">Doctor</p>
                </div>
                <div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-1" />
                    {appointment.date}
                  </div>
                  <div className="flex items-center text-gray-600 mt-1">
                    <Clock className="h-4 w-4 mr-1" />
                    {appointment.time}
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    appointment.status === 'approved' ? 'bg-green-100 text-green-800' :
                    appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    appointment.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                  </span>
                </div>
              </div>
              <div className="mt-4 bg-gray-50 rounded-lg p-3">
                <p className="text-gray-700">{appointment.reason}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">MediCare Plus - Admin Panel</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-gray-600" />
                <span className="text-gray-700">Admin: {user.name}</span>
              </div>
              <Button onClick={onLogout} variant="secondary">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <Card className="p-4">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('manage-doctors')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'manage-doctors' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Users className="h-4 w-4 inline mr-2" />
                  Manage Doctors
                </button>
                <button
                  onClick={() => setActiveTab('view-appointments')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'view-appointments' ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Calendar className="h-4 w-4 inline mr-2" />
                  All Appointments
                </button>
              </nav>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {activeTab === 'manage-doctors' && <ManageDoctorsTab />}
            {activeTab === 'view-appointments' && <ViewAllAppointmentsTab />}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      const userData = JSON.parse(savedUser);
      setCurrentPage(`${userData.role}-dashboard`);
    }
  }, []);

  const login = async (email: string, password: string, role: string): Promise<boolean> => {
    try {
      const response = await fetch('http://localhost:8080/medicare-api/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
          role
        })
      });

      const data = await response.json();
      
      if (data.success && data.user) {
        setUser(data.user);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        setCurrentPage(`${data.user.role}-dashboard`);
        return true;
      } else {
        console.error('Login failed:', data.error);
        return false;
      }
    } catch (error) {
      console.error('Login error:', error);
      // Fallback to local storage for development
      return loginLocal(email, password, role);
    }
  };

  const loginLocal = (email: string, password: string, role: string): boolean => {
    // Default admin credentials
    if (role === 'admin' && email === 'admin@medicare.com' && password === 'admin123') {
      const adminUser: User = {
        id: 'admin',
        name: 'Administrator',
        email: 'admin@medicare.com',
        role: 'admin'
      };
      setUser(adminUser);
      localStorage.setItem('currentUser', JSON.stringify(adminUser));
      setCurrentPage('admin-dashboard');
      return true;
    }

    // Default doctor credentials
    if (role === 'doctor') {
      const doctors = [
        { id: '1', email: 'om@medicare.com', password: 'doctor123', name: 'Dr. Om Jain' },
        { id: '2', email: 'michael@medicare.com', password: 'doctor123', name: 'Dr. Michael Chen' },
        { id: '3', email: 'priya@medicare.com', password: 'doctor123', name: 'Dr. Priya Sharma' },
        { id: '4', email: 'james@medicare.com', password: 'doctor123', name: 'Dr. James Wilson' }
      ];

      const doctor = doctors.find(d => d.email === email && d.password === password);
      if (doctor) {
        const doctorUser: User = {
          id: doctor.id,
          name: doctor.name,
          email: doctor.email,
          role: 'doctor'
        };
        setUser(doctorUser);
        localStorage.setItem('currentUser', JSON.stringify(doctorUser));
        setCurrentPage('doctor-dashboard');
        return true;
      }
    }

    // Check registered patients and doctors
    if (role === 'patient' || role === 'doctor') {
      const savedUsers = localStorage.getItem('users');
      if (savedUsers) {
        const users = JSON.parse(savedUsers);
        const foundUser = users.find((u: User) => u.email === email && u.role === role);
        if (foundUser) {
          setUser(foundUser);
          localStorage.setItem('currentUser', JSON.stringify(foundUser));
          setCurrentPage(`${role}-dashboard`);
          return true;
        }
      }
    }

    return false;
  };

  const register = async (userData: any): Promise<boolean> => {
    try {
      const response = await fetch('http://localhost:8080/medicare-api/api/users/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });

      const data = await response.json();
      
      if (data.success && data.user) {
        setUser(data.user);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        return true;
      } else {
        console.error('Registration failed:', data.error);
        alert(data.error || 'Registration failed');
        return false;
      }
    } catch (error) {
      console.error('Registration error:', error);
      // Fallback to local storage for development
      return registerLocal(userData);
    }
  };

  const registerLocal = (userData: any): boolean => {
    try {
      const newUser: User = {
        id: Date.now().toString(),
        ...userData
      };

      const savedUsers = localStorage.getItem('users');
      const users = savedUsers ? JSON.parse(savedUsers) : [];
      
      // Check if email already exists
      if (users.some((u: User) => u.email === userData.email)) {
        alert('Email already exists');
        return false;
      }

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      // If registering as doctor, also add to doctors list
      if (userData.role === 'doctor') {
        const newDoctor: Doctor = {
          id: newUser.id,
          name: userData.name,
          specialization: userData.specialization,
          experience: userData.experience,
          email: userData.email,
          mobile: userData.mobile
        };

        const savedDoctors = localStorage.getItem('doctors');
        const doctors = savedDoctors ? JSON.parse(savedDoctors) : [];
        doctors.push(newDoctor);
        localStorage.setItem('doctors', JSON.stringify(doctors));
      }
      
      setUser(newUser);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
    setCurrentPage('home');
  };

  // Render current page
  if (currentPage === 'home') {
    return <LandingPage onNavigate={setCurrentPage} />;
  }

  if (currentPage === 'login') {
    return <LoginPage onNavigate={setCurrentPage} onLogin={login} />;
  }

  if (currentPage === 'register') {
    return <RegistrationPage onNavigate={setCurrentPage} onRegister={register} />;
  }

  if (currentPage === 'doctor-signup') {
    return <DoctorSignupPage onNavigate={setCurrentPage} onRegister={register} />;
  }


  if (currentPage === 'patient-dashboard' && user?.role === 'patient') {
    return <PatientDashboard user={user} onNavigate={setCurrentPage} onLogout={logout} />;
  }

  if (currentPage === 'doctor-dashboard' && user?.role === 'doctor') {
    return <DoctorDashboard user={user} onLogout={logout} />;
  }

  if (currentPage === 'admin-dashboard' && user?.role === 'admin') {
    return <AdminDashboard user={user} onLogout={logout} />;
  }

  return <LandingPage onNavigate={setCurrentPage} />;
}

export default App;
