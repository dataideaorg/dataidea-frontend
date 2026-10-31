'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { FLAGSHIP_COHORT } from '../lib/cohort';
import { IconExternal, IconMail, IconPhone, IconPlace } from './icons';

export const CTA: React.FC = () => {
  useEffect(() => {
    // Load Beehiiv embed script
    const script = document.createElement('script');
    script.src = 'https://subscribe-forms.beehiiv.com/embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="contact" className="w-full py-20 md:py-32 bg-ground border-t border-line">
      <motion.div
        className="max-w-4xl mx-auto px-4 md:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-normal text-bright mb-6 font-serif leading-[1.15]"
        >
          Ready to Transform Your Career?
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-support max-w-2xl mx-auto mb-8"
        >
          The January 2027 live cohort starts {FLAGSHIP_COHORT.startDateShort}. Apply for a seat, or subscribe for updates.
        </motion.p>

        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <Button size="lg" variant="primary" href="/cohort">
            Join the January 2027 Cohort
          </Button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex justify-center items-center mb-8"
        >
          <iframe
            src="https://subscribe-forms.beehiiv.com/1183471d-1aea-40d3-aa5e-81264543bdac"
            className="beehiiv-embed"
            data-test-id="beehiiv-embed"
            frameBorder="0"
            scrolling="no"
            style={{
              width: '400px',
              height: '45px',
              margin: 0,
              borderRadius: '0px 0px 0px 0px',
              backgroundColor: 'transparent',
              boxShadow: '0 0 #0000',
              maxWidth: '100%'
            }}
          />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row gap-8 justify-center items-center mt-12 pt-8 border-t border-line"
        >
          <div className="text-center md:text-left">
            <p className="text-mute text-sm inline-flex items-center gap-2 justify-center md:justify-start">
              <IconMail className="h-4 w-4" />
              Email
            </p>
            <a href="mailto:dataideaorg@gmail.com" className="block text-bright font-semibold link-inline">
              dataideaorg@gmail.com
            </a>
          </div>
          <div className="text-center md:text-left">
            <p className="text-mute text-sm inline-flex items-center gap-2 justify-center md:justify-start">
              <IconPhone className="h-4 w-4" />
              Phone
            </p>
            <a href="tel:+256701520768" className="block text-bright font-semibold link-inline">
              +256 701 520768
            </a>
          </div>
          <div className="text-center md:text-left">
            <p className="text-mute text-sm inline-flex items-center gap-2 justify-center md:justify-start">
              <IconPlace className="h-4 w-4" />
              Location
            </p>
            <p className="text-bright font-semibold">Kampala, Uganda</p>
          </div>
          <div className="text-center md:text-left">
            <p className="text-mute text-sm inline-flex items-center gap-2 justify-center md:justify-start">
              <IconExternal className="h-4 w-4" />
              Website
            </p>
            <a href="https://dataidea.org" target="_blank" rel="noopener noreferrer" className="block text-bright font-semibold link-inline">
              dataidea.org
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};