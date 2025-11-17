import { group } from "console"
import Form from "next/form"
import { Field,FieldDescription,FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"

export type FormFieldProps = Readonly<{
    label?: string,
    children: React.ReactNode
}>

export type FormGroupProps = Readonly<{
    label: string,
    description?: string,
    fields: Array<FormFieldProps>
}>

export default function CommonForm({
    props,
    action,
    className
}: {
    props: Array<FormGroupProps>,
    action: (formData: FormData) => void | Promise<void>,
    className?: string
}) {
    return (
        <Form action={action} className={className}>
            {props.map((group,idx) => {
                return (
                    <FieldGroup key={idx}>
                        <FieldSet>
                            <FieldLegend>
                                {group.label}
                            </FieldLegend>
                            <FieldDescription>
                                {group.description}
                            </FieldDescription>
                            <FieldGroup>
                                {group.fields.map((field,field_idx) => {
                                    return (
                                        <Field key={field_idx}>
                                            <FieldLabel>
                                                {field.label}
                                            </FieldLabel>
                                            {field.children}
                                        </Field>
                                    )
                                })}
                            </FieldGroup>
                        </FieldSet>
                    </FieldGroup>
                )
            })}
        </Form>
    )
}