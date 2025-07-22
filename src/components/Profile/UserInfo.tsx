import { userInfoSchema, userInfoSchemaType } from "@/schemas/UserInfoSchema";
import { styles } from "@/styles/style";
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from "@/components/ui/button"
import {
      Form,
      FormControl,
      FormField,
      FormItem,
      FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils";


export default function UserInfo() {
      const form = useForm<userInfoSchemaType>({
            resolver: zodResolver(userInfoSchema),
            defaultValues: {
                  phone: "+998",
                  name: ""
            }
      })

      function onSubmit(values: userInfoSchemaType) {
            console.log(values)
      }
      return (
            <div className="w-full max-w-md mx-auto px-2 sm:px-4 md:px-0">
                <div className="w-full mb-4">
                    <h2 className={`${styles.title} text-center sm:text-left`}>Shaxsiy ma'lumotlarim</h2>
                </div>
                <Form {...form} >
                    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-md space-y-4 mt-5">
                        <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input placeholder="Raqamingiz" className={cn(styles.input, "w-full min-w-0 bg-background")} {...field} type="phone" inputMode="numeric" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input placeholder="Ismingizni" className={cn(styles.input, "w-full min-w-0 bg-background")} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="w-full flex justify-end">
                            <Button className={`${styles.button} w-full sm:w-auto`} type="submit">O'zgarishlarni saqlash</Button>
                        </div>
                    </form>
                </Form>
            </div>
      )
}

