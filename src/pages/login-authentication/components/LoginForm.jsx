import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const LoginForm = ({ 
  onSubmit, 
  isLoading, 
  currentLanguage,
  formData,
  setFormData,
  errors,
  setErrors 
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const content = {
    EN: {
      title: 'Metro Operations Login',
      subtitle: 'Secure access to AI Metro OS platform',
      username: 'Username',
      password: 'Password',
      role: 'Select Role',
      usernamePlaceholder: 'Enter your username',
      passwordPlaceholder: 'Enter your password',
      login: 'Authenticate',
      forgotPassword: 'Forgot Password?',
      secureLogin: 'Blockchain Secured Login',
      roles: [
        { value: 'Admin', label: 'System Administrator' },
        { value: 'Operator', label: 'Operations Manager' },
        { value: 'Engineer', label: 'Technical Engineer' },
        { value: 'Viewer', label: 'Data Viewer' }
      ]
    },
    HI: {
      title: 'मेट्रो संचालन लॉगिन',
      subtitle: 'AI मेट्रो OS प्लेटफॉर्म तक सुरक्षित पहुंच',
      username: 'उपयोगकर्ता नाम',
      password: 'पासवर्ड',
      role: 'भूमिका चुनें',
      usernamePlaceholder: 'अपना उपयोगकर्ता नाम दर्ज करें',
      passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
      login: 'प्रमाणीकरण',
      forgotPassword: 'पासवर्ड भूल गए?',
      secureLogin: 'ब्लॉकचेन सुरक्षित लॉगिन',
      roles: [
        { value: 'Admin', label: 'सिस्टम प्रशासक' },
        { value: 'Operator', label: 'संचालन प्रबंधक' },
        { value: 'Engineer', label: 'तकनीकी इंजीनियर' },
        { value: 'Viewer', label: 'डेटा दर्शक' }
      ]
    },
    ML: {
      title: 'മെട്രോ ഓപ്പറേഷൻസ് ലോഗിൻ',
      subtitle: 'AI മെട്രോ OS പ്ലാറ്റ്‌ഫോമിലേക്കുള്ള സുരക്ഷിത പ്രവേശനം',
      username: 'ഉപയോക്തൃനാമം',
      password: 'പാസ്‌വേഡ്',
      role: 'റോൾ തിരഞ്ഞെടുക്കുക',
      usernamePlaceholder: 'നിങ്ങളുടെ ഉപയോക്തൃനാമം നൽകുക',
      passwordPlaceholder: 'നിങ്ങളുടെ പാസ്‌വേഡ് നൽകുക',
      login: 'പ്രാമാണീകരണം',
      forgotPassword: 'പാസ്‌വേഡ് മറന്നോ?',
      secureLogin: 'ബ്ലോക്ക്‌ചെയിൻ സുരക്ഷിത ലോഗിൻ',
      roles: [
        { value: 'Admin', label: 'സിസ്റ്റം അഡ്മിനിസ്ട്രേറ്റർ' },
        { value: 'Operator', label: 'ഓപ്പറേഷൻസ് മാനേജർ' },
        { value: 'Engineer', label: 'ടെക്നിക്കൽ എഞ്ചിനീയർ' },
        { value: 'Viewer', label: 'ഡാറ്റ വ്യൂവർ' }
      ]
    }
  };

  const t = content?.[currentLanguage] || content?.EN;

  const mockCredentials = {
    'admin@metro.gov.in': { password: 'Metro@2024', role: 'Admin' },
    'operator@metro.gov.in': { password: 'Ops@2024', role: 'Operator' },
    'engineer@metro.gov.in': { password: 'Eng@2024', role: 'Engineer' },
    'viewer@metro.gov.in': { password: 'View@2024', role: 'Viewer' }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.username) {
      newErrors.username = 'Username is required';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    }
    
    if (!formData?.role) {
      newErrors.role = 'Role selection is required';
    }

    // Check credentials
    if (formData?.username && formData?.password) {
      const validCredential = mockCredentials?.[formData?.username];
      if (!validCredential || validCredential?.password !== formData?.password) {
        newErrors.credentials = 'Invalid username or password';
      } else if (validCredential?.role !== formData?.role) {
        newErrors.role = 'Selected role does not match your account';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="Train" size={24} color="white" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-foreground">{t?.title}</h1>
        <p className="text-sm text-muted-foreground">{t?.subtitle}</p>
        <div className="flex items-center justify-center space-x-2 text-xs text-success">
          <Icon name="Shield" size={14} />
          <span>{t?.secureLogin}</span>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label={t?.username}
          type="email"
          placeholder={t?.usernamePlaceholder}
          value={formData?.username}
          onChange={(e) => handleInputChange('username', e?.target?.value)}
          error={errors?.username}
          required
          iconName="User"
        />

        <div className="relative">
          <Input
            label={t?.password}
            type={showPassword ? 'text' : 'password'}
            placeholder={t?.passwordPlaceholder}
            value={formData?.password}
            onChange={(e) => handleInputChange('password', e?.target?.value)}
            error={errors?.password}
            required
            iconName="Lock"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-8 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={16} />
          </button>
        </div>

        <Select
          label={t?.role}
          options={t?.roles}
          value={formData?.role}
          onChange={(value) => handleInputChange('role', value)}
          error={errors?.role}
          required
          placeholder="Choose your role"
        />

        {errors?.credentials && (
          <div className="flex items-center space-x-2 text-error text-sm bg-error/10 p-3 rounded-md">
            <Icon name="AlertCircle" size={16} />
            <span>{errors?.credentials}</span>
          </div>
        )}

        <Button
          type="submit"
          fullWidth
          loading={isLoading}
          iconName="Shield"
          iconPosition="left"
          size="lg"
        >
          {t?.login}
        </Button>

        <div className="text-center">
          <button
            type="button"
            className="text-sm text-primary hover:text-primary/80 transition-colors"
          >
            {t?.forgotPassword}
          </button>
        </div>
      </form>
      <div className="border-t border-border pt-4">
        <div className="text-xs text-muted-foreground space-y-1">
          <p className="font-medium">Mock Credentials for Testing:</p>
          <p>Admin: admin@metro.gov.in / Metro@2024</p>
          <p>Operator: operator@metro.gov.in / Ops@2024</p>
          <p>Engineer: engineer@metro.gov.in / Eng@2024</p>
          <p>Viewer: viewer@metro.gov.in / View@2024</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;