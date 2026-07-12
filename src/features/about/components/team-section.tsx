import Image from "next/image";
import Link from "next/link";

import { AppContainer } from "@/components/layout/app-container";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { AboutTeamContent } from "@/features/about/types";

type TeamSectionProps = {
  content: AboutTeamContent;
};

function TeamSection({ content }: TeamSectionProps) {
  return (
    <section
      data-slot="team-section"
      aria-labelledby="team-section-heading"
      className="border-border bg-muted/20 border-y py-16"
    >
      <AppContainer className="flex flex-col gap-8">
        <SectionHeading
          as="h2"
          title={content.title}
          description={content.description}
        />

        <ul
          aria-label="Team members"
          className="grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {content.members.map((member) => (
            <li key={member.id}>
              <Card className="h-full overflow-hidden py-0">
                <div className="bg-muted relative aspect-square w-full overflow-hidden">
                  <Image
                    src={member.photo.url}
                    alt={member.photo.alt}
                    width={member.photo.width}
                    height={member.photo.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="size-full object-cover"
                  />
                </div>
                <CardHeader className="gap-1 px-4 pt-4 pb-2">
                  <CardTitle className="text-base">{member.name}</CardTitle>
                  <CardDescription>{member.role}</CardDescription>
                </CardHeader>
                {member.socialLinks.length > 0 ? (
                  <CardContent className="px-4 pb-4">
                    <ul
                      aria-label={`${member.name} social links`}
                      className="flex list-none flex-wrap gap-2"
                    >
                      {member.socialLinks.map((link) => (
                        <li key={`${member.id}-${link.platform}`}>
                          <Link
                            href={link.href}
                            aria-label={link.label}
                            className="text-primary hover:text-primary/80 text-xs font-medium underline-offset-4 hover:underline"
                            tabIndex={link.href === "#" ? -1 : undefined}
                            aria-disabled={link.href === "#" ? true : undefined}
                          >
                            {link.platform}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                ) : null}
              </Card>
            </li>
          ))}
        </ul>
      </AppContainer>
    </section>
  );
}

export { TeamSection };
