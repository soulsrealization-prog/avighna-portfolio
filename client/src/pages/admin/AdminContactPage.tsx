import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import AdminLayout from "./AdminLayout";
import { insertContactInfoSchema, type ContactInfo } from "@shared/schema";

export default function AdminContactPage() {
  const { toast } = useToast();

  const { data: contact } = useQuery<ContactInfo>({
    queryKey: ["/api/content/contact"],
  });

  const form = useForm({
    resolver: zodResolver(insertContactInfoSchema),
    values: contact || {
      email: "",
      phone: "",
      whatsapp: "+91 9985558118",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      latitude: "0",
      longitude: "0",
      businessHoursWeekday: "Mon-Fri: 9 AM - 9 PM",
      businessHoursWeekend: "Sun: 9 AM - 2 PM",
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: any) => apiRequest("PUT", "/api/content/contact", data),
    onSuccess: () => {
      toast({ title: "Success", description: "Contact info updated" });
      queryClient.invalidateQueries({ queryKey: ["/api/content/contact"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update contact info" });
    },
  });

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <h1 className="text-3xl font-serif font-light mb-8">Edit Contact Information</h1>

        <Card>
          <CardHeader>
            <CardTitle>Contact Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit((data) => updateMutation.mutate(data))} className="space-y-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="info@avighna.com" {...field} data-testid="input-contact-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input placeholder="+91 XXXXX XXXXX" {...field} data-testid="input-contact-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="whatsapp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>WhatsApp Number</FormLabel>
                      <FormControl>
                        <Input placeholder="+91 9985558118" {...field} data-testid="input-contact-whatsapp" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Input placeholder="Street address" {...field} data-testid="input-contact-address" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>City</FormLabel>
                      <FormControl>
                        <Input placeholder="City" {...field} data-testid="input-contact-city" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>State</FormLabel>
                      <FormControl>
                        <Input placeholder="State" {...field} data-testid="input-contact-state" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="zipCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ZIP Code</FormLabel>
                      <FormControl>
                        <Input placeholder="000000" {...field} data-testid="input-contact-zip" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="latitude"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Latitude (for Map)</FormLabel>
                      <FormControl>
                        <Input placeholder="0" {...field} data-testid="input-contact-lat" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="longitude"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Longitude (for Map)</FormLabel>
                      <FormControl>
                        <Input placeholder="0" {...field} data-testid="input-contact-lng" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="businessHoursWeekday"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Hours (Weekdays)</FormLabel>
                      <FormControl>
                        <Input placeholder="Mon-Fri: 9 AM - 9 PM" {...field} data-testid="input-contact-hours-weekday" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="businessHoursWeekend"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Hours (Weekend)</FormLabel>
                      <FormControl>
                        <Input placeholder="Sun: 9 AM - 2 PM" {...field} data-testid="input-contact-hours-weekend" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-contact">
                  {updateMutation.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
