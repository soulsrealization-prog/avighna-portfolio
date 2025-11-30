import { useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, X, Download } from "lucide-react";

interface ImageUploadFieldProps {
  value: string | null | undefined;
  onChange: (url: string | null) => void;
  label?: string;
  previewHeight?: string;
}

export function ImageUploadField({ 
  value, 
  onChange, 
  label = "Image Preview",
  previewHeight = "h-48"
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onChange(result);
      };
      reader.readAsDataURL(file);
    }
  }, [onChange]);

  const handleDelete = useCallback(() => {
    onChange(null);
  }, [onChange]);

  const handleDownload = useCallback(() => {
    if (!value) return;
    
    const link = document.createElement('a');
    link.href = value;
    link.download = `${label.toLowerCase().replace(/\s+/g, '-')}-image.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [value, label]);

  return (
    <div className="space-y-3">
      <div className={`rounded-md overflow-hidden border ${previewHeight} bg-muted flex items-center justify-center`}>
        {value ? (
          <img 
            src={value} 
            alt={label} 
            className="w-full h-full object-contain p-2"
            data-testid="img-preview"
            onError={(e) => {
              e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23e5e7eb' width='400' height='300'/%3E%3C/svg%3E";
            }}
          />
        ) : (
          <div className="text-center text-muted-foreground text-sm">
            <Upload className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No image uploaded</p>
            <p className="text-xs">Click "Upload" to add one</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          asChild
          data-testid="button-upload-image"
        >
          <label className="cursor-pointer">
            <Upload className="h-4 w-4 mr-2" />
            Upload
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
              data-testid="input-file-upload"
            />
          </label>
        </Button>
        {value && (
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownload}
              data-testid="button-download-image"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={handleDelete}
              data-testid="button-delete-image"
            >
              <X className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
