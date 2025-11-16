interface PinataResponse {
  IpfsHash: string;
  PinSize: number;
  Timestamp: string;
}

export class IPFSService {
  private apiKey: string;
  private secretKey: string;
  private jwt: string;

  constructor() {
    this.apiKey = import.meta.env.VITE_PINATA_API_KEY || '';
    this.secretKey = import.meta.env.VITE_PINATA_SECRET_KEY || '';
    this.jwt = import.meta.env.VITE_PINATA_JWT || '';
  }

  async uploadFile(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.jwt}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`IPFS upload failed: ${response.statusText}`);
    }

    const result: PinataResponse = await response.json();
    return `ipfs://${result.IpfsHash}`;
  }

  async uploadJSON(data: object): Promise<string> {
    const response = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.jwt}`,
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`IPFS JSON upload failed: ${response.statusText}`);
    }

    const result: PinataResponse = await response.json();
    return `ipfs://${result.IpfsHash}`;
  }
}

export const ipfsService = new IPFSService();