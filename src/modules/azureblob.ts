import { BlobServiceClient } from "@azure/storage-blob";

const blobServiceClient = BlobServiceClient.fromConnectionString(
  process.env.AZURE_STORAGE_CONNECTION_STRING
);
const containerName = "promptpay-qr";
const containerClient = blobServiceClient.getContainerClient(containerName);

export default containerClient;
