export const Skeleton = ({ className = '', ...props }: React.ComponentProps<'div'>) => {
  return <div data-slot='skeleton' className={`skeleton ${className}`.trim()} {...props} />
}
