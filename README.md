# 🛡️ ThreatFlow - Next-Generation Threat Modeling Platform

[![React](https://img.shields.io/badge/React-19.1.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.2-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.13-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **Enterprise-grade threat modeling made intuitive, collaborative, and intelligent.**

ThreatFlow revolutionizes cybersecurity threat modeling with a modern, React-based platform that combines the power of STRIDE methodology with cutting-edge visualization, AI-powered threat detection, and comprehensive enterprise features.

## 🌟 **Key Features**

### 🎨 **Modern Visual Interface**
- **Interactive Diagramming**: Drag-and-drop interface powered by React Flow
- **Real-time Collaboration**: Multi-user editing with live cursors and changes
- **Dark/Light Mode**: Fully responsive design with theme switching
- **Mobile Optimized**: Touch-friendly interface for tablets and mobile devices

### 🔒 **Advanced Threat Modeling**
- **STRIDE Methodology**: Built-in support for all STRIDE threat categories
- **AI-Powered Suggestions**: Intelligent threat identification and recommendations
- **Risk Assessment**: Automated risk scoring and heat map visualization
- **Threat Intelligence Integration**: Real-time threat data from multiple sources

### 📊 **Enterprise Analytics**
- **Comprehensive Dashboards**: Risk metrics, compliance status, and trend analysis
- **Advanced Reporting**: PDF, JSON, and PNG export with customizable templates
- **Business Impact Assessment**: Quantify security risks in business terms
- **Attack Surface Analysis**: Automated discovery and mapping of attack vectors

### 🏢 **Enterprise Features**
- **Role-Based Access Control (RBAC)**: Granular permissions and user management
- **Workflow Management**: Approval processes and automated security reviews
- **Compliance Frameworks**: Built-in support for NIST, ISO 27001, SOC 2, and more
- **Audit Logging**: Complete audit trail of all model changes and access

### 🔗 **Integrations & Automation**
- **Security Tool Integration**: SIEM, vulnerability scanners, and testing tools
- **CI/CD Pipeline Integration**: Automated threat model validation
- **API-First Architecture**: RESTful APIs for custom integrations
- **Template Gallery**: Pre-built templates for common architectures

## 🚀 **Quick Start**

### Prerequisites
- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/threatflow.git
cd threatflow

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
open http://localhost:3002
```

### First Steps
1. **Create Your First Model**: Click "Create New Model" on the welcome page
2. **Add Elements**: Drag components from the stencils panel to build your architecture
3. **Identify Threats**: Use the AI suggestions or manually add STRIDE-based threats
4. **Assess Risks**: Set likelihood and impact scores for comprehensive risk analysis
5. **Export & Share**: Generate reports and share with your team

## 📋 **Core Components**

### 🎯 **Threat Modeling Engine**
- **Element Types**: External Entities, Processes, Data Stores, Data Flows, Trust Boundaries
- **STRIDE Categories**: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege
- **Risk Levels**: Low, Medium, High, Critical with customizable scoring
- **Security Controls**: Preventive, Detective, Corrective, and Compensating controls

### 🧠 **AI & Intelligence**
- **Threat Suggestion Engine**: ML-powered threat identification
- **Pattern Recognition**: Automatic detection of common security anti-patterns
- **Threat Intelligence Feeds**: Integration with external threat databases
- **Scenario Simulation**: What-if analysis for different attack scenarios

### 📈 **Analytics & Visualization**
- **Risk Heatmaps**: Visual representation of threat landscape
- **Trend Analysis**: Historical risk progression and improvement tracking
- **Compliance Dashboards**: Real-time compliance status across frameworks
- **Executive Reporting**: High-level summaries for leadership

### 🔧 **Administration**
- **User Management**: Create and manage user accounts and teams
- **Permission System**: Fine-grained access control for models and features
- **Workflow Engine**: Customizable approval and review processes
- **Integration Hub**: Centralized management of external tool connections

## 🏗️ **Architecture**

### **Frontend Stack**
- **React 19**: Modern React with concurrent features
- **TypeScript**: Full type safety and enhanced developer experience
- **Tailwind CSS**: Utility-first styling with dark mode support
- **React Flow**: Interactive node-based diagrams
- **Zustand**: Lightweight state management with persistence

### **Key Libraries**
- **Recharts**: Advanced data visualization and charting
- **html2canvas & jsPDF**: High-quality export functionality
- **Heroicons**: Consistent iconography throughout the application
- **date-fns**: Robust date manipulation and formatting

### **Data Management**
- **Local Storage**: Client-side persistence for models and preferences
- **JSON Import/Export**: Standard format for model sharing and backup
- **Auto-save**: Automatic model saving every 30 seconds

## 📊 **Feature Matrix**

| Feature Category | Components | Status |
|------------------|------------|--------|
| **Core Modeling** | Stencils, Properties, Threats, Model Info | ✅ Complete |
| **Visualization** | Canvas, Analytics, Risk Heatmaps | ✅ Complete |
| **Collaboration** | Real-time editing, Comments, Versioning | ✅ Complete |
| **Security** | Integrations, Threat Intel, RBAC | ✅ Complete |
| **Enterprise** | Compliance, Workflows, Audit Logging | ✅ Complete |
| **Reporting** | PDF/PNG Export, Comprehensive Reports | ✅ Complete |
| **Administration** | User Management, Settings | ✅ Complete |

## 🎨 **Templates & Examples**

ThreatFlow includes pre-built templates for common architectures:

- **Web Applications**: Three-tier web apps with database backends
- **Mobile Applications**: Native mobile apps with cloud APIs
- **Cloud Infrastructure**: Microservices and container-based architectures
- **IoT Systems**: Connected device ecosystems
- **API Services**: RESTful and GraphQL API architectures

## 🔧 **Development**

### **Project Structure**
```
src/
├── components/          # Reusable UI components
│   ├── nodes/          # React Flow node components
│   └── panels/         # Sidebar panel components
├── contexts/           # React contexts (Theme, etc.)
├── hooks/              # Custom React hooks
├── pages/              # Main application pages
├── services/           # External service integrations
├── stores/             # Zustand state management
├── types/              # TypeScript type definitions
├── utils/              # Utility functions and helpers
└── styles/             # Global styles and themes
```

### **Available Scripts**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run test         # Run test suite (when implemented)
```

### **Testing**
ThreatFlow includes comprehensive testing utilities:
- **Automated Feature Tests**: Browser-based testing of all functionality
- **File Import Debugging**: Specialized tools for troubleshooting import issues
- **Standalone Test Pages**: Independent testing environments

## 🌐 **Browser Support**

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |

## 📱 **Mobile Support**

ThreatFlow is fully responsive and optimized for:
- **Tablets**: Full functionality with touch-optimized interface
- **Mobile Phones**: Core features with mobile-specific UI adaptations
- **Touch Devices**: Gesture support for pan, zoom, and selection

## 🔒 **Security Features**

- **Client-Side Security**: No sensitive data transmitted to external servers
- **Local Storage Encryption**: Sensitive model data encrypted in browser storage
- **Secure Export**: Sanitized exports with configurable data inclusion
- **Access Control**: Role-based permissions for enterprise deployments

## 🚀 **Performance**

- **Fast Loading**: Optimized bundle size with code splitting
- **Smooth Interactions**: 60fps animations and transitions
- **Large Models**: Efficient handling of complex threat models (1000+ elements)
- **Memory Management**: Automatic cleanup and garbage collection

## 🤝 **Contributing**

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### **Development Setup**
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and add tests
4. Commit your changes: `git commit -m 'Add amazing feature'`
5. Push to the branch: `git push origin feature/amazing-feature`
6. Open a Pull Request

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **React Flow Team**: For the excellent diagramming library
- **Tailwind CSS**: For the utility-first CSS framework
- **Heroicons**: For the beautiful icon set
- **Security Community**: For threat modeling best practices and feedback

## 📞 **Support**

- **Documentation**: [docs.threatflow.com](https://docs.threatflow.com)
- **Issues**: [GitHub Issues](https://github.com/your-org/threatflow/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/threatflow/discussions)
- **Email**: support@threatflow.com

---

**Built with ❤️ by the ThreatFlow Team**

*Making cybersecurity threat modeling accessible, collaborative, and intelligent for teams of all sizes.*