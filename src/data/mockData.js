export const generateMetrics = () => {
  const now = new Date();
  return Array.from({ length: 20 }, (_, i) => ({
    time: new Date(now - (19 - i) * 30000).toLocaleTimeString(),
    cpu: Math.floor(Math.random() * 40 + 40),
    memory: Math.floor(Math.random() * 30 + 50),
    network: Math.floor(Math.random() * 500 + 100),
  }));
};

export const instances = [
  { id: "i-001", name: "Web Server", platform: "AWS EC2", status: "Running" },
  { id: "i-002", name: "DB Server", platform: "AWS RDS", status: "Running" },
  { id: "i-003", name: "App Server", platform: "Azure VM", status: "Warning" },
  { id: "i-004", name: "Cache Server", platform: "AWS ElastiCache", status: "Running" },
];

export const costData = [
  { service: "EC2 Instances", cost: 142.5 },
  { service: "RDS Database", cost: 89.3 },
  { service: "S3 Storage", cost: 23.1 },
  { service: "Lambda Functions", cost: 5.6 },
  { service: "Azure VMs", cost: 78.2 },
];