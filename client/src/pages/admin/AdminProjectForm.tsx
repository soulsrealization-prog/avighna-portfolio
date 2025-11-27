import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, useParams } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Save, X, Image as ImageIcon } from "lucide-react";
import AdminLayout from "./AdminLayout";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Project } from "@shared/schema";

export default function AdminProjectForm() {
  const params = useParams();
  const projectId = params.id;
  const isEditing = projectId && projectId !== "new";
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "interior",
    location: "",
    year: "",
    images: [] as string[],
    featured: false,
  });

  const [imageUrl, setImageUrl] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [pdfCount, setPdfCount] = useState(0);
  const MAX_IMAGES = 200; // Support ~10 PDFs with ~20 images each
  const MAX_PDFS = 10;

  const { data: existingProject, isLoading } = useQuery<Project>({
    queryKey: ["/api/projects", projectId],
    enabled: !!isEditing,
  });

  useEffect(() => {
    if (existingProject) {
      setFormData({
        title: existingProject.title,
        description: existingProject.description,
        category: existingProject.category,
        location: existingProject.location || "",
        year: existingProject.year || "",
        images: existingProject.images || [],
        featured: existingProject.featured,
      });
    }
  }, [existingProject]);

  const createMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest("POST", "/api/projects", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({
        title: "Project created",
        description: "Your project has been created successfully.",
      });
      setLocation("/admin/projects");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create project. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest("PUT", `/api/projects/${projectId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({
        title: "Project updated",
        description: "Your project has been updated successfully.",
      });
      setLocation("/admin/projects");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update project. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      updateMutation.mutate(formData);
    } else {
      createMutation.mutate(formData);
    }
  };

  const addImage = () => {
    if (imageUrl.trim()) {
      if (formData.images.length >= MAX_IMAGES) {
        toast({
          title: "Limit Reached",
          description: `Maximum ${MAX_IMAGES} images allowed per project.`,
          variant: "destructive",
        });
        return;
      }
      setFormData({
        ...formData,
        images: [...formData.images, imageUrl.trim()],
      });
      setImageUrl("");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const filesToProcess = Array.from(files);
    let pdfFilesCount = 0;
    let imageFilesCount = 0;

    // Separate PDFs and images
    for (const file of filesToProcess) {
      if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
        pdfFilesCount++;
      } else {
        imageFilesCount++;
      }
    }

    // Check PDF limit
    if (pdfCount + pdfFilesCount > MAX_PDFS) {
      toast({
        title: "PDF Limit Reached",
        description: `Maximum ${MAX_PDFS} PDFs allowed per project. You have uploaded ${pdfCount} PDFs.`,
        variant: "destructive",
      });
      return;
    }

    const remainingSlots = MAX_IMAGES - formData.images.length;
    if (remainingSlots <= 0) {
      toast({
        title: "Image Limit Reached",
        description: `Maximum ${MAX_IMAGES} images allowed per project.`,
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    try {
      let newPdfCount = pdfCount;

      for (const file of filesToProcess) {
        // Check if file is PDF
        if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
          // Send PDF to backend for extraction
          const pdfFormData = new FormData();
          pdfFormData.append("pdf", file);

          const extractResponse = await fetch("/api/extract-pdf", {
            method: "POST",
            body: pdfFormData,
          });

          if (extractResponse.ok) {
            const { imageUrls } = await extractResponse.json();
            // Add extracted image URLs
            setFormData((prev) => ({
              ...prev,
              images: [...prev.images, ...imageUrls].slice(0, MAX_IMAGES),
            }));
            newPdfCount++;
            toast({
              title: "PDF Processed",
              description: `Extracted ${imageUrls.length} images from PDF.`,
            });
          } else {
            toast({
              title: "PDF Processing Failed",
              description: "Failed to extract images from PDF",
              variant: "destructive",
            });
          }
        } else {
          // Regular image upload
          const formDataObj = new FormData();
          formDataObj.append("file", file);
          formDataObj.append("upload_preset", "avighna_projects");
          formDataObj.append("cloud_name", "djlqm8zvt");

          const response = await fetch(
            "https://api.cloudinary.com/v1_1/djlqm8zvt/image/upload",
            {
              method: "POST",
              body: formDataObj,
            }
          );

          if (response.ok) {
            const data = await response.json();
            setFormData((prev) => ({
              ...prev,
              images: [...prev.images, data.secure_url],
            }));
          } else {
            toast({
              title: "Upload Failed",
              description: "Failed to upload image to Cloudinary",
              variant: "destructive",
            });
          }
        }
      }

      setPdfCount(newPdfCount);
    } catch (error) {
      toast({
        title: "Upload Error",
        description: "Error uploading files",
        variant: "destructive",
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const removeImage = (index: number) => {
    setFormData({
      ...formData,
      images: formData.images.filter((_, i) => i !== index),
    });
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  if (isEditing && isLoading) {
    return (
      <AdminLayout>
        <div className="text-center py-12 text-muted-foreground">
          Loading project...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/admin/projects")}
            data-testid="button-back"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-serif font-light">
              {isEditing ? "Edit Project" : "New Project"}
            </h1>
            <p className="text-muted-foreground">
              {isEditing
                ? "Update your project details"
                : "Add a new project to your portfolio"}
            </p>
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Project Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Modern Living Room Makeover"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                  data-testid="input-title"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) =>
                      setFormData({ ...formData, category: value })
                    }
                  >
                    <SelectTrigger id="category" data-testid="select-category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="interior">Interior</SelectItem>
                      <SelectItem value="construction">Construction</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Hyderabad"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    data-testid="input-location"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="year">Year</Label>
                <Input
                  id="year"
                  placeholder="e.g., 2024"
                  value={formData.year}
                  onChange={(e) =>
                    setFormData({ ...formData, year: e.target.value })
                  }
                  data-testid="input-year"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the project, the work done, materials used, etc."
                  rows={5}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                  data-testid="input-description"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Project Images</Label>
                  <span className="text-xs text-muted-foreground">{formData.images.length}/{MAX_IMAGES}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Paste image URL"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      disabled={formData.images.length >= MAX_IMAGES}
                      data-testid="input-image-url"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addImage}
                      disabled={formData.images.length >= MAX_IMAGES || !imageUrl.trim()}
                      data-testid="button-add-image"
                    >
                      Add URL
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,.pdf"
                      multiple
                      onChange={handleImageUpload}
                      disabled={isUploading || formData.images.length >= MAX_IMAGES}
                      data-testid="input-image-upload"
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      disabled={!fileInputRef.current?.files?.length || isUploading || formData.images.length >= MAX_IMAGES}
                      data-testid="button-upload-images"
                    >
                      {isUploading ? "Uploading..." : "Upload"}
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Upload up to {MAX_PDFS} PDFs or {MAX_IMAGES} total images. PDFs will extract all images automatically. ({pdfCount}/{MAX_PDFS} PDFs uploaded, {formData.images.length}/{MAX_IMAGES} images)
                </p>

                {formData.images.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {formData.images.map((url, index) => (
                      <div
                        key={index}
                        className="relative aspect-video rounded-md overflow-hidden bg-muted"
                      >
                        <img
                          src={url}
                          alt={`Project image ${index + 1}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "";
                            (e.target as HTMLImageElement).alt = "Failed to load";
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black/90"
                          data-testid={`button-remove-image-${index}`}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {formData.images.length === 0 && (
                  <div className="border-2 border-dashed rounded-md p-8 text-center">
                    <ImageIcon className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">
                      No images added yet. Add image URLs or upload files above.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between p-4 rounded-md bg-muted/50">
                <div>
                  <Label htmlFor="featured" className="font-medium">
                    Featured Project
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Show this project on the homepage
                  </p>
                </div>
                <Switch
                  id="featured"
                  checked={formData.featured}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, featured: checked })
                  }
                  data-testid="switch-featured"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLocation("/admin/projects")}
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isPending}
                  className="flex-1"
                  data-testid="button-save"
                >
                  <Save className="mr-2 h-4 w-4" />
                  {isPending
                    ? "Saving..."
                    : isEditing
                    ? "Update Project"
                    : "Create Project"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
