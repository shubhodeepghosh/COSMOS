import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustBadges = ({ currentLanguage }) => {
  const content = {
    EN: {
      certifications: 'Government Certifications',
      badges: [
        { name: 'Digital India', icon: 'Shield' },
        { name: 'ISO 27001 Certified', icon: 'Award' },
        { name: 'CERT-In Approved', icon: 'CheckCircle' },
        { name: 'Blockchain Secured', icon: 'Lock' }
      ],
      authorities: [
        'Ministry of Railways, Govt. of India',
        'Kochi Metro Rail Limited (KMRL)',
        'Indian Railway Standards (IRS)'
      ]
    },
    HI: {
      certifications: 'सरकारी प्रमाणपत्र',
      badges: [
        { name: 'डिजिटल इंडिया', icon: 'Shield' },
        { name: 'ISO 27001 प्रमाणित', icon: 'Award' },
        { name: 'CERT-In अनुमोदित', icon: 'CheckCircle' },
        { name: 'ब्लॉकचेन सुरक्षित', icon: 'Lock' }
      ],
      authorities: [
        'रेल मंत्रालय, भारत सरकार',
        'कोच्चि मेट्रो रेल लिमिटेड (KMRL)',
        'भारतीय रेलवे मानक (IRS)'
      ]
    },
    ML: {
      certifications: 'സർക്കാർ സർട്ടിഫിക്കേഷനുകൾ',
      badges: [
        { name: 'ഡിജിറ്റൽ ഇന്ത്യ', icon: 'Shield' },
        { name: 'ISO 27001 സർട്ടിഫൈഡ്', icon: 'Award' },
        { name: 'CERT-In അംഗീകൃതം', icon: 'CheckCircle' },
        { name: 'ബ്ലോക്ക്‌ചെയിൻ സുരക്ഷിതം', icon: 'Lock' }
      ],
      authorities: [
        'റെയിൽവേ മന്ത്രാലയം, ഇന്ത്യാ ഗവൺമെന്റ്',
        'കൊച്ചി മെട്രോ റെയിൽ ലിമിറ്റഡ് (KMRL)',
        'ഇന്ത്യൻ റെയിൽവേ സ്റ്റാൻഡേർഡ്സ് (IRS)'
      ]
    }
  };

  const t = content?.[currentLanguage] || content?.EN;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-sm font-medium text-foreground mb-4">{t?.certifications}</h3>
        <div className="grid grid-cols-2 gap-3">
          {t?.badges?.map((badge, index) => (
            <div 
              key={index}
              className="flex flex-col items-center space-y-2 p-3 bg-muted/50 rounded-lg border border-border hover:bg-muted transition-colors"
            >
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon name={badge?.icon} size={16} className="text-primary" />
              </div>
              <span className="text-xs text-center text-foreground font-medium">
                {badge?.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border pt-4">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <Icon name="Building" size={16} className="text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">
              Authorized by
            </span>
          </div>
          <div className="space-y-1">
            {t?.authorities?.map((authority, index) => (
              <p key={index} className="text-xs text-muted-foreground">
                {authority}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
        <div className="flex items-center space-x-1">
          <Icon name="Shield" size={12} className="text-success" />
          <span>SSL Secured</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Lock" size={12} className="text-success" />
          <span>256-bit Encryption</span>
        </div>
      </div>
    </div>
  );
};

export default TrustBadges;