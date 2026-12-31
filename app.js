/* =========================================================
   TUPS TECHNOLOGIES
   PHASE 2 WEBSITE JAVASCRIPT
========================================================= */


/* =========================================================
   GLOBAL ELEMENTS
========================================================= */

const contentArea =
  document.getElementById("content-area");

const navButtons =
  document.querySelectorAll(".nav-button[data-page]");

const schoolButtons =
  document.querySelectorAll(".school-item");

const applicationModal =
  document.getElementById("application-modal");

const applicationForm =
  document.getElementById("application-form");

const selectedApp =
  document.getElementById("selected-app");

const applicationTitle =
  document.getElementById("application-title");

const modalClose =
  document.getElementById("modal-close");

const modalCancel =
  document.getElementById("modal-cancel");

const currentYear =
  document.getElementById("current-year");


/* =========================================================
   YEAR
========================================================= */

if (currentYear) {

  currentYear.textContent =
    new Date().getFullYear();

}



/* =========================================================
   PAGE DATA
========================================================= */

const pages = {


  /* =======================================================
     HOME
  ======================================================== */

  home: `

    <section class="content-page">


     <!-- HOME PROMO CARD -->

<div class="home-promo-card">

  <!-- LEFT: PROMOTIONAL SLIDER -->
  <div class="home-promo-slider">

    <div
  class="home-promo-slide active"
  data-promo-slide="0"
>
  <video
    class="home-promo-video"
    autoplay
    muted
    loop
    playsinline
    preload="metadata"
  >
    <source
      src="videos/home_demo.mp4"
      type="video/mp4"
    >
  </video>
</div>


   <div
  class="home-promo-slide"
  data-promo-slide="1"
>
  <img
    class="home-promo-image"
    src="images/home-real-exam.webp"
    alt="TUPS CBT examination room showing a candidate answering questions"
    loading="lazy"
    decoding="async"
  >
</div>

<div
  class="home-promo-slide"
  data-promo-slide="2"
>
  <img
    class="home-promo-image"
    src="images/home-cbt.webp"
    alt="TUPS CBT student login portal"
    loading="lazy"
    decoding="async"
  >
</div>
    <div class="home-promo-dots">

      <button
        class="home-promo-dot active"
        data-promo-target="0"
        aria-label="Show promotion 1"
      ></button>

      <button
        class="home-promo-dot"
        data-promo-target="1"
        aria-label="Show promotion 2"
      ></button>

      <button
        class="home-promo-dot"
        data-promo-target="2"
        aria-label="Show promotion 3"
      ></button>

    </div>

  </div>


  <!-- RIGHT: STATIC TUPS APP IMAGE -->

  <div class="home-promo-app">

    <img
      src="images/tups-school-management-mobile-login.jpg"
      alt="TUPS school management portal login displayed on a mobile phone"
      loading="eager" fetchpriority="high"
      decoding="async"
    >

  </div>

</div>

      <!-- =====================================================
           PARTNER SCHOOLS PUBLICITY CAROUSEL
      ====================================================== -->

      <section class="partner-carousel-section">

        <div class="partner-carousel-heading">

          <span class="partner-carousel-kicker">
            OUR PARTNER SCHOOLS
          </span>

          <h1>
            School Management and CBT Solutions for Nigerian Schools
          </h1>

          <p>
            Discover activities, events and special moments
            from schools powered and supported by TUPS Technologies.
          </p>

        </div>


        <div class="partner-carousel">

          <button
            class="partner-carousel-btn partner-carousel-prev"
            type="button"
            aria-label="Previous partner school"
          >
            <i class="fa-solid fa-chevron-left"></i>
          </button>


          <div class="partner-carousel-viewport">

            <div
              class="partner-carousel-track"
              id="partner-carousel-track"
            >


              <!-- CARD 2 -->

              <article class="partner-school-card">

                <div class="partner-school-image">

                  <img
                    src="images/cwa.jpg"
                    alt="Children's World Academy"
                    loading="lazy"
                    decoding="async"
                  >

                </div>

                <div class="partner-school-info">

                  <h3>
                    Children's World Academy Gwarinpa, Abuja.
                  </h3>

                  <p>
                    Our Services.
                  </p>

                </div>

              </article>


              <!-- CARD 3 -->

              <article class="partner-school-card">

                <div class="partner-school-image">

                  <img
                    src="images/angelite.JPG"
                    alt="Angelite International School"
                    loading="lazy"
                    decoding="async"
                  >

                </div>

                <div class="partner-school-info">

                  <h3>
                    Angelite International School
                  </h3>

                  <p>
                    School Admission 2026.
                  </p>

                </div>

              </article>

  <!-- CARD 1 -->

              <article class="partner-school-card">

                <div class="partner-school-image">

                  <img
                    src="images/lbis_admission.jpg"
                    alt="Lead British International School admission information"
                    loading="lazy"
                    decoding="async"
                  >

                </div>

                <div class="partner-school-info">

                  <h3>
                    Lead British International School, Abuja.
                  </h3>

                  <p>
                    Admission in Progress.
                  </p>

                </div>

              </article>

    <!-- CARD 4 -->

              <article class="partner-school-card">

                <div class="partner-school-image">

                  <img
                    src="images/pis.jpg"
                    alt="Premier International School - 
					Academic Excellence Awards 2026"
                    loading="lazy"
                    decoding="async"
                  >

                </div>

                <div class="partner-school-info">

                  <h3>
                    Premier International School
                  </h3>

                  <p>
                    CLASS OF 2025/2026 WAEC RESULTS
                  </p>

                </div>

              </article>


            </div>

          </div>


          <button
            class="partner-carousel-btn partner-carousel-next"
            type="button"
            aria-label="Next partner school"
          >
            <i class="fa-solid fa-chevron-right"></i>
          </button>


        </div>


        <div
          class="partner-carousel-dots"
          aria-label="Partner school carousel navigation"
        >

          <button
            class="partner-carousel-dot active"
            type="button"
            data-partner-slide="0"
            aria-label="Show partner schools 1 and 2"
          ></button>

          <button
            class="partner-carousel-dot"
            type="button"
            data-partner-slide="1"
            aria-label="Show partner schools 2 and 3"
          ></button>

          <button
            class="partner-carousel-dot"
            type="button"
            data-partner-slide="2"
            aria-label="Show partner schools 3 and 4"
          ></button>

        </div>

      </section>

	   <!-- TECHNOLOGY DESIGNED FOR SCHOOLS -->
       <div class="technology-schools-wrapper">
      
	  <!-- INTRODUCTION -->
      
	  <div class="section-heading technology-schools-section">

      

        <h3>
          Technology Designed for Schools
        </h3>

        <p>
          TUPS Technologies provides digital
          solutions and creative services for
          schools, organisations and businesses.
        </p>

      </div>




      <!-- SERVICES -->

      <div class="content-grid">


        <article class="content-card">

          <div class="card-icon">

            <i class="fa-solid fa-school"></i>

          </div>

          <h3>
            School Management
          </h3>

          <p>
            Manage important school operations
            through an integrated digital platform.
          </p>
          <p><a href="/services/school-management/">Explore TUPS School Management</a></p>

        </article>



        <article class="content-card">

          <div class="card-icon">

            <i class="fa-solid fa-laptop-code"></i>

          </div>

          <h3>
            TUP CBT
          </h3>

          <p>
            Deliver computer-based examinations
            using a dedicated CBT environment.
          </p>
          <p><a href="/cbt/">Explore the TUPS CBT platform</a></p>

        </article>



        <article class="content-card">

          <div class="card-icon">

            <i class="fa-solid fa-bullhorn"></i>

          </div>

          <h3>
            School Advertising
          </h3>

          <p>
            Promote school activities,
            announcements, events and achievements.
          </p>

        </article>



        <article class="content-card">

          <div class="card-icon">

            <i class="fa-solid fa-globe"></i>

          </div>

          <h3>
            Digital Services
          </h3>

          <p>
            Websites, graphics and digital content
            designed around your organisation.
          </p>

        </article>


      </div>




      <!-- STATS -->

      <div class="stats-grid">


        <div class="stat-card">

          <strong>
            Schools
          </strong>

          <span>
            Growing Partner Network
          </span>

        </div>


        <div class="stat-card">

          <strong>
            TUPS
          </strong>

          <span>
            School Management Platform
          </span>

        </div>


        <div class="stat-card">

          <strong>
            CBT
          </strong>

          <span>
            Computer Based Testing
          </span>

        </div>


        <div class="stat-card">

          <strong>
            24/7
          </strong>

          <span>
            Digital Accessibility
          </span>

        </div>


      </div>
</div>

<!-- WHY TUPS -->
<div class="why-tups-wrapper">

  <div class="section-heading why-tups-section">

    <h3>
      Why Choose TUPS?
    </h3>

    <p>
      Explore the powerful modules that make
      TUPS a complete digital solution for schools.
    </p>

  </div>


  <div class="tups-modules-grid">


    <!-- ATTENDANCE -->
    <article class="tups-module-card">

      <div class="tups-module-image">
        <img
          src="images/tups-school-attendance-management.jpg"
          alt="TUPS school attendance management dashboard showing daily attendance records"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="tups-module-content">

        <h3>
          Attendance
        </h3>

        <p>
          Mark and track student attendance efficiently
          as parents receive instant message alerts on
          arrival and departure of their wards, while
          keeping accurate daily attendance records.
        </p>

      </div>

    </article>


    <!-- SCHOOL CALENDAR -->
    <article class="tups-module-card">

      <div class="tups-module-image">
        <img
          src="images/tups-school-calendar-dashboard.jpg"
          alt="TUPS school calendar dashboard showing scheduled school events"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="tups-module-content">

        <h3>
          School Calendar
        </h3>

        <p>
          Organise school events, activities,
          important dates and academic schedules,
          all available through the Parents Portal.
        </p>

      </div>

    </article>


    <!-- COMMUNICATION BOOK -->
    <article class="tups-module-card">

      <div class="tups-module-image">
        <img
          src="images/tups-school-communication-book-dashboard.jpg"
          alt="TUPS digital school communication book dashboard for teachers and parents"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="tups-module-content">

        <h3>
          Communication Book
        </h3>

        <p>
          Connect teachers, parents and school
          administrators through digital communication.
          A three-way communication channel between
          parents, teachers and the school.
        </p>

      </div>

    </article>


    <!-- ONLINE RESULT CHECKER -->
    <article class="tups-module-card">

      <div class="tups-module-image">
        <img
          src="images/tups-school-online-result-checker.jpg"
          alt="TUPS online student result checker form"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="tups-module-content">

        <h3>
          Online Result Checker
        </h3>

        <p>
          Give students and parents secure access
          to check academic results online from
          anywhere and at any time.
        </p>

      </div>

    </article>


    <!-- STUDENTS / PARENTS PORTAL -->
    <article class="tups-module-card">

      <div class="tups-module-image">
        <img
          src="images/tups-students-parents-portal.jpg"
          alt="TUPS Students and Parents Portal"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="tups-module-content">

        <h3>
          Students / Parents Portal
        </h3>

        <p>
          Provide convenient access to results,
          school information and important updates
          through a dedicated online portal.
        </p>

      </div>

    </article>


    <!-- TEACHER'S PORTAL -->
    <article class="tups-module-card">

      <div class="tups-module-image">
        <img
          src="images/tups-teachers-portal.jpg"
          alt="TUPS Teacher's Portal"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="tups-module-content">

        <h3>
          Teacher's Portal
        </h3>

        <p>
          Equip teachers with tools for academic
          records, results, classroom activities
          and effective school management.
        </p>

      </div>

    </article>


    <!-- ADMIN PORTAL -->
    <article class="tups-module-card">

      <div class="tups-module-image">
        <img
          src="images/tups-admin-portal.jpg"
          alt="TUPS Admin Portal"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="tups-module-content">

        <h3>
          Admin Portal
        </h3>

        <p>
          Manage school operations, users, records,
          resources and important administrative
          activities from one central platform.
        </p>

      </div>

    </article>


    <!-- PROGRAMMED RESULTS GRADING -->
    <article class="tups-module-card">

      <div class="tups-module-image">
        <img
          src="images/tups-programmed-results.jpg"
          alt="TUPS Programmed Results Grading System"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="tups-module-content">

        <h3>
          Programmed Results Grading System
        </h3>

        <p>
          Automate result computation and grading
          using programmed academic assessment rules
          for accurate and consistent results.
        </p>

      </div>

    </article>

    <!-- ANNOUNCEMENT DASHBOARD -->
    <article class="tups-module-card">

      <div class="tups-module-image">
        <img
          src="images/tups-school-announcements-dashboard.jpg"
          alt="TUPS school announcements dashboard showing school events and notices"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="tups-module-content">

        <h3>
          School Announcements
        </h3>

        <p>
         All School announcements displays on the parent/students 
		 portal for parents to be always updated.
        </p>

      </div>

    </article>


    <!-- CBT SOFTWARE -->
    <article class="tups-module-card">

      <div class="tups-module-image">
        <img
          src="images/tups-cbt-software.jpg"
          alt="TUPS CBT Software"
          loading="lazy"
          decoding="async"
        >
      </div>

      <div class="tups-module-content">

        <h3>
          CBT Software
        </h3>

        <p>
          Deliver computer-based examinations through
          a dedicated and structured CBT environment
          designed for modern schools.
        </p>

      </div>

    </article>


  </div>

</div>


<!-- CLIENT TESTIMONIALS -->
<section class="testimonials-section" id="client-testimonials">
  <div class="section-heading">
    <h3>What Our Clients Say</h3>
    <p>Hear from schools and organisations using TUPS Technologies.</p>
  </div>

  <div class="testimonial-list" id="testimonial-list" aria-live="polite">
    <p class="testimonial-loading">Loading approved testimonials...</p>
  </div>

  <div class="testimonial-submit-panel">
    <div class="testimonial-submit-heading">
      <h4>Share Your Experience with TUPS</h4>
      <p>Have you worked with us or used one of our solutions? We would love to hear from you.</p>
    </div>
    <form id="testimonial-submit-form" class="testimonial-submit-form">
      <div class="testimonial-form-grid">
        <label>Full name <span aria-hidden="true">*</span>
          <input name="full_name" type="text" maxlength="120" autocomplete="name" required>
        </label>
        <label>School / Organisation <span aria-hidden="true">*</span>
          <input name="organisation" type="text" maxlength="160" autocomplete="organization" required>
        </label>
        <label>Position / Designation
          <input name="designation" type="text" maxlength="120" placeholder="e.g. School Administrator">
        </label>
        <label>Email address (optional)
          <input name="email" type="email" maxlength="254" autocomplete="email">
        </label>
      </div>
      <label class="testimonial-photo-label">Profile photo (optional)
        <input name="photo" type="file" accept="image/jpeg,image/png,image/webp">
        <small>JPG, PNG or WebP · Maximum 3 MB. Your photo is reviewed before it can appear publicly.</small>
      </label>
      <label class="testimonial-comment-label">Your testimonial <span aria-hidden="true">*</span>
        <textarea name="testimonial" rows="5" minlength="20" maxlength="2000" required placeholder="Tell us about your experience with TUPS..."></textarea>
      </label>
      <div class="testimonial-honeypot" aria-hidden="true">
        <label>Leave this field empty<input name="website" type="text" tabindex="-1" autocomplete="off"></label>
      </div>
      <div class="testimonial-form-actions">
        <button type="submit" class="testimonial-submit-button">Submit Testimonial</button>
        <p class="testimonial-privacy-note">Submissions are reviewed by TUPS before they appear publicly.</p>
      </div>
      <p id="testimonial-submit-status" class="testimonial-submit-status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>

<!-- CTA -->

      <section class="cta-section">

        <h3>
          Ready to take your school digital?
        </h3>

        <p>
          Talk to TUPS Technologies about our
          School Management App, CBT and other
          digital services.
        </p>

        <button
          class="cta-button application-trigger"
          data-app="School Management App"
        >

          <i class="fa-solid fa-paper-plane"></i>

          Get Started

        </button>

      </section>


    </section>

  `,



  /* =======================================================
     ABOUT
  ======================================================== */

  services: `
<section class="content-page">
  <h1>Technology and Digital Services for Schools and Organisations</h1>
  <p>TUPS Technologies brings together school software and practical digital services for educational institutions, businesses and organisations. The aim is to help schools organise important information, support day-to-day administration, communicate with their communities and present their work clearly online.</p>
  <h2>School Technology Solutions</h2>
  <div class="content-grid">
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-school"></i></div><h3>School Management Software</h3><p>TUPS School Management supports school administration, student information, attendance, fees, financial monitoring, result computation, digital results and parent–teacher communication.</p><p><a href="/services/school-management/">Explore TUPS School Management</a></p><p><a href="https://www.tupstechnologies.com/" target="_blank" rel="noopener">Open the School Management portal</a></p></article>
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-laptop-code"></i></div><h3>Computer-Based Testing</h3><p>TUPS CBT gives schools a dedicated browser-based environment for preparing examinations, organising candidate activity and reviewing examination information and results.</p><p><a href="/cbt/">Explore TUPS CBT for Schools</a></p></article>
  </div>
  <h2>Digital Communication and Creative Services</h2>
  <div class="content-grid">
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-bullhorn"></i></div><h3>School Advertising and Publicity</h3><p>Give school activities, admissions notices, events, announcements and achievements a digital showcase through TUPS partner-school publicity.</p><p><a href="/advertisements/">Explore School Advertising</a></p></article>
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-globe"></i></div><h3>Website Design and Development</h3><p>Build a clear online presence for a school, business or organisation with a website that presents its identity, services, information and contact channels.</p><p><a href="/services/web-design/">Explore Website Design</a></p></article>
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-pen-nib"></i></div><h3>Graphics Design</h3><p>Communicate information visually through branding materials, flyers, posters, announcements and campaign graphics for schools and organisations.</p><p><a href="/services/graphics-design/">Explore Graphics Design</a></p></article>
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-photo-film"></i></div><h3>Digital Content Creation</h3><p>Prepare visual, written and social content that helps organisations explain their activities, share updates and communicate with their audiences.</p><p><a href="/services/content-creation/">Explore Content Creation</a></p></article>
  </div>
  <section class="cta-section"><h2>Discuss a TUPS Service</h2><p>Tell us about your school, organisation or project and the service you are interested in. Our enquiry form provides a direct way to share the details with TUPS Technologies.</p><p>Read the <a href="/faqs/">TUPS frequently asked questions</a> or <a href="/contact/">contact our team</a> for more information.</p><button class="cta-button application-trigger" data-app="General Enquiry" type="button">Make an Enquiry</button></section>
</section>
  `,

  about: `
<section class="content-page">
  <h1>About TUPS Technologies</h1>
  <p>TUPS Technologies is an independently owned technology and digital services company led by <strong>Achunonu Kelvin Obiajunwa</strong>, Owner and Lead Software Developer. The company builds practical solutions for schools, organisations and businesses, bringing together school management software, computer-based testing, website development, graphics design, digital content creation and school publicity.</p>
  <div class="developer-profile">
    <div class="developer-photo"><img src="images/Obaino.webp" alt="Achunonu Kelvin Obiajunwa, Owner and Lead Software Developer of TUPS Technologies" loading="lazy" decoding="async"></div>
    <div class="developer-text">
      <h2>Achunonu Kelvin Obiajunwa</h2><div class="developer-role">Owner &amp; Lead Software Developer</div>
      <p>Achunonu Kelvin Obiajunwa is the owner of TUPS Technologies and leads its software development work. Also known as Kelvin Obiajunwa and Kelvin Obi, he is responsible for developing the TUPS School Management ecosystem and focuses on creating practical digital systems that help schools organise administrative and academic processes through structured digital workflows.</p>
      <p>The TUPS School Management platform brings together areas such as student records, attendance, school fees, financial monitoring, result computation, digital results, announcements and parent–teacher communication. TUPS CBT extends the company's school technology work into browser-based computer examinations, with tools for school administrators, teachers and students.</p>
      <p>Alongside software development, TUPS Technologies provides website design, graphics design, content creation and digital advertising services. These services support schools and organisations that need both practical technology tools and clear ways to communicate their work.</p>
    </div>
  </div>
  <h2>Building Technology for Better Schools</h2>
  <p>The focus is on useful technology: tools that address real school and organisational workflows, present information clearly and make important activities easier to organise. Product pages on this website explain the available school platforms, show interface images and link to the relevant portals.</p>
  <div class="content-grid">
    <article class="content-card"><h3>School-focused software</h3><p>Digital systems for school administration, academic records, attendance, results and communication.</p></article>
    <article class="content-card"><h3>Examination technology</h3><p>A dedicated computer-based testing platform for schools that want to organise examinations through a browser-based system.</p></article>
    <article class="content-card"><h3>Digital services</h3><p>Websites, visual design, content and publicity support for schools, businesses and organisations.</p></article>
  </div>
  <section class="cta-section"><h2>Connect with TUPS Technologies</h2><p>Explore our <a href="/services/">services</a> or <a href="/contact/">contact the team</a> about a school technology or digital service enquiry.</p></section>
</section>
  `,


  /* =======================================================
     SCHOOL MANAGEMENT
  ======================================================== */

  "school-management": `

    <section class="content-page">

      <h1>
        TUPS School Management App
      </h1>

      <p>
        TUPS School Management App is a digital school management system for
        Nigerian schools. It brings key administrative, academic and parent
        communication activities into one platform, with tools for organising
        student records, recording attendance, managing school fee information,
        monitoring finances, computing results and sharing school announcements.
      </p>

      <p>
        Explore our <a href="/cbt/">computer-based testing platform for schools</a>,
        read the <a href="/faqs/">TUPS FAQs</a>, or
        <a href="/contact/">contact TUPS Technologies</a> about your school's requirements.
      </p>

      <!-- =================================================
           TUPS SCHOOL MANAGEMENT APP
           SCREENSHOT GALLERY
      ================================================== -->

      <section class="tups-app-gallery-section">




        <div class="tups-app-gallery">


          <!-- 1. SCHOOL LOGIN DASHBOARD -->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/tups-school-login-dashboard.jpg"
                alt="TUPS school login screen for accessing the school management system"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                School Login Dashboard
              </h3>

              <p>
                A central dashboard that gives schools and Parents
                access to the secured TUPS login Portal.
              </p>

            </div>

          </article>

          <!-- 2. SCHOOL MANAGEMENT DASHBOARD-->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/tups-school-management-dashboard.jpg"
                alt="TUPS school management dashboard for school administration"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                School Management Dashboard
              </h3>

              <p>
                A seperated and organized Dashboard that isolates Teacher's Portal from Admin's Portal with well loaded require features.
              </p>

            </div>

          </article>


 <!-- 3. STUDENT DASHBOARD -->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/students_portal.JPG"
                alt="TUPS Student Dashboard"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                Student Dashboard
              </h3>

              <p>
                Organise student records and essential
                academic information in a structured
                and easily accessible environmen for parents
				to view their wards information and see school 
				activities such as school calendar, Announcements,
				 Addverts, communication book, etc.
              </p>

            </div>

          </article>

          <!-- 4. STUDENT ATTENDANCE SYSTEM-->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/tups-school-attendance-management.jpg"
                alt="TUPS school attendance management dashboard showing daily attendance records"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                Student Attendance Marker and Alert
              </h3>

              <p>
                Students Attendance at arrival and departure are marked and 
				by our attendance marker, counts are taken and relevant
				analytics are derived.
              </p>

            </div>

          </article>


          <!-- 5. TEACHER & ADMINISTRATIVE ACCESS -->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/admin.JPG"
                alt="TUPS Teacher and Administrative Access"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                Dedicated & Secured Admin Access Portal.
              </h3>

              <p>
                Provide authorised
                administrators with dedicated access to functions
                relevant to their responsibilities.
              </p>

            </div>

          </article>


          <!-- 6. SCHOOL FEES -->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/student_fees.JPG"
                alt="TUPS School Fees Management"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                School Fees Management
              </h3>

              <p>
                Organised Payments and payment records, monitor
                outstanding balances, and keep school
                fee information properly structured.
              </p>

            </div>

          </article>


          <!-- 7. FINANCIAL ANALYTICS -->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/fin_analytics.JPG"
                alt="TUPS Financial Analytics and Monitoring"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                Financial Analytics & Monitoring
              </h3>

              <p>
                View organised financial information
                to support monitoring, analysis, and
                better school management decisions.
              </p>

            </div>

          </article>


          <!-- 8. REPORT CARD TEMPLATE SYSTEM -->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/result template.JPG"
                alt="TUPS Report Card Template System"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                Report Card Template System
              </h3>

              <p>
                Manage academic results and broadsheet
                records and generate a programmed result 
				using a designated sectional template.
              </p>

            </div>

          </article>


          <!-- 9. AUTOMATED RESULT COMPUTATION -->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/computations.JPG"
                alt="TUPS Automated Result Computation"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                Automated Result Computation
              </h3>

              <p>
                Automate calculations such as totals,
                averages, positions, grades, and other
                academic result processes with a 
				programmed TUPS Result System MENU BAR.
              </p>

            </div>

          </article>


          <!-- 10. DIGITAL RESULTS -->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/results.jpg"
                alt="TUPS Digital Result Generation and Checking"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                Digital Result Generation & Checking
              </h3>

              <p>
                Generate digital academic results and
                provide convenient access to student
                performance records.
              </p>

            </div>

          </article>


          <!-- 11. PARENT-TEACHER COMMUNICATION -->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/pta_communication.JPG"
                alt="TUPS Parent Teacher Communication"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                Parent–Teacher Communication
              </h3>

              <p>
                Support structured communication between
                parents, teachers, and the school through
                a digital communication environment.
              </p>

            </div>

          </article>


          <!-- 12. ANNOUNCEMENTS -->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/tups-school-announcements-dashboard.jpg"
                alt="TUPS school announcements dashboard showing school events and notices"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                Announcements & Parent-Teacher-Admin Communication
              </h3>

              <p>
                Publish important school announcements,
                notices, information, and a 3-way communication betwen Teacher, Parentand School Admin.
              </p>

            </div>

          </article>


          <!-- 13. PARENT INFORMATION ACCESS-->

          <article class="tups-app-card">

            <div class="tups-app-image">

              <img
                src="images/Parents_info_access.jpg"
                alt="TUPS Parent School Information Access"
                loading="lazy"
                decoding="async"
              >

            </div>

            <div class="tups-app-info">

              <h3>
                Parent Information Access
              </h3>

              <p>
                Give parents convenient access to relevant
                school information and communication from
                wherever they are without having to call
				school management.
              </p>

            </div>

          </article>


        </div>

      </section>


      <section class="school-management-faq" aria-labelledby="school-management-faq-title">
        <h2 id="school-management-faq-title">Frequently Asked Questions About School Management Software</h2>
        <div class="content-grid">
          <article class="content-card">
            <h3>What is TUPS School Management?</h3>
            <p>It is a web-based school management platform that helps Nigerian schools organise student information, attendance, school fee records, academic results and communication.</p>
          </article>
          <article class="content-card">
            <h3>Which school activities can it support?</h3>
            <p>The available modules cover student information, attendance recording, fee and financial monitoring, result computation, digital result access, announcements and parent–teacher communication.</p>
          </article>
          <article class="content-card">
            <h3>Can parents access school information?</h3>
            <p>Yes. The platform includes a parent-facing area for relevant student information, school updates, announcements and communication.</p>
          </article>
          <article class="content-card">
            <h3>Does the platform include attendance and result tools?</h3>
            <p>Yes. Schools can record student arrival and departure, manage report-card templates and broadsheet records, and use the programmed result workflow.</p>
          </article>
          <article class="content-card">
            <h3>How can a school enquire about TUPS School Management?</h3>
            <p>Use the application enquiry button on this page to send your school's interest to TUPS Technologies, or visit the School Management portal.</p>
          </article>
          <article class="content-card">
            <h3>Where can I learn about TUPS CBT?</h3>
            <p>Visit the <a href="/cbt/">TUPS CBT platform page</a> to learn about the separate computer-based examination solution.</p>
          </article>
        </div>
      </section>

      <section class="cta-section">

        <h3>
          Interested in TUPS School Management?
        </h3>

        <p>
          Contact us to learn how your school
          can become a TUPS partner.
        </p>
        <p>
          You can also explore <a href="/cbt/">TUPS CBT</a>,
          browse our <a href="/faqs/">frequently asked questions</a>,
          or visit the <a href="/contact/">Contact page</a>.
        </p>

        <button
          class="cta-button application-trigger"
          data-app="School Management App"
        >

          Apply for School Management App

        </button>

      </section>

    </section>

  `,




  /* =======================================================
     CBT
  ======================================================== */

  cbt: `
<section class="content-page">
  <h1>CBT Platform in Nigeria for Schools</h1>
  <p>TUPS CBT is a computer-based test platform for Nigerian schools that want to manage examinations online. The browser-based examination software gives each school a dedicated workspace, helps teachers prepare and manage tests for their assigned classes, and allows students to complete examinations in a structured online examination room. School administrators can oversee candidate activity and access examination records and results from the school workspace.</p>
  <p>Whether your school is moving from paper-based tests or improving an existing digital examination process, TUPS CBT brings important examination tasks into one organised platform. Learn about our <a href="/services/school-management/">school management software</a>, read the <a href="/faqs/">TUPS FAQs</a>, or <a href="/contact/">contact TUPS Technologies</a> to discuss your school's requirements.</p>

  <section class="tups-app-gallery-section" aria-labelledby="cbt-gallery-heading">
    <div class="tups-app-gallery-heading"><h2 id="cbt-gallery-heading">Explore the TUPS CBT Examination Platform</h2><p>These product views show the examination experience and the workspaces available to school teams.</p></div>
    <div class="tups-app-gallery">
      <article class="tups-app-card"><div class="tups-app-image"><img src="images/home-real-exam.webp" alt="Student using the TUPS CBT computer-based examination room" loading="lazy" decoding="async"></div><div class="tups-app-info"><h3>Student Examination Room</h3><p>Students access examinations assigned by their school through the TUPS CBT examination room.</p></div></article>
      <article class="tups-app-card"><div class="tups-app-image"><img src="images/home-cbt.webp" alt="TUPS CBT online examination platform for Nigerian schools" loading="lazy" decoding="async"></div><div class="tups-app-info"><h3>CBT Platform Access</h3><p>Authorised school users access the platform through a web browser on supported devices.</p></div></article>
      <article class="tups-app-card"><div class="tups-app-image"><img src="images/tups-cbt-school-admin-dashboard.png" alt="TUPS CBT school administrator dashboard for managing examination workspaces" loading="lazy" decoding="async"></div><div class="tups-app-info"><h3>School Administrator Dashboard</h3><p>A school-level workspace for administrators to oversee examination activity and student records.</p></div></article>
      <article class="tups-app-card"><div class="tups-app-image"><img src="images/tups-cbt-school-admin-results-panel.png" alt="TUPS CBT school administrator examination results panel" loading="lazy" decoding="async"></div><div class="tups-app-info"><h3>School Results Panel</h3><p>Review examination results and access assessment information from the school administration workspace.</p></div></article>
      <article class="tups-app-card"><div class="tups-app-image"><img src="images/tups-cbt-teacher-results-dashboard.png" alt="TUPS CBT teacher dashboard displaying examination results" loading="lazy" decoding="async"></div><div class="tups-app-info"><h3>Teacher Results View</h3><p>Teachers can review examination performance and result information for their assigned classes.</p></div></article>
      <article class="tups-app-card"><div class="tups-app-image"><img src="images/tups-cbt-teacher-question-extraction.png" alt="TUPS CBT teacher question preparation and extraction interface" loading="lazy" decoding="async"></div><div class="tups-app-info"><h3>Teacher Question Preparation</h3><p>Question extraction tools support teachers as they prepare examination content.</p></div></article>
    </div>
  </section>

  <h2>Online examination software for school administrators, teachers and students</h2>
  <p>TUPS CBT organises examination access around school roles. Administrators manage the school workspace and candidate activity, teachers work with examinations and assigned classes, and students use the examination room to complete tests made available to them.</p>
  <div class="content-grid">
    <article class="content-card"><h3>School workspace administration</h3><p>School administrators manage their school's workspace, student records and examination activity.</p></article>
    <article class="content-card"><h3>Teacher-managed examinations</h3><p>Teachers prepare and manage examinations for the classes assigned to them.</p></article>
    <article class="content-card"><h3>Exam scheduling</h3><p>Organise examination sessions in line with the school's examination timetable.</p></article>
    <article class="content-card"><h3>Live candidate monitoring</h3><p>Use the administrator workspace to view candidate activity during ongoing examination sessions.</p></article>
    <article class="content-card"><h3>Timed examination sessions</h3><p>The examination room displays remaining time, question progress and a question navigator. Answers are saved automatically, and timed sessions submit when time expires.</p></article>
    <article class="content-card"><h3>Examination records and results</h3><p>School teams can manage examination records and access student examination reports and result information.</p></article>
  </div>

  <section aria-labelledby="cbt-process-heading">
    <h2 id="cbt-process-heading">How schools use the TUPS CBT platform</h2>
    <p>The computer-based testing process is organised around the responsibilities of the school, its teachers and its candidates.</p>
    <div class="content-grid">
      <article class="content-card"><h3>1. Set up the school workspace</h3><p>The school administrator manages the school workspace and the student and teacher records needed for examination activity.</p></article>
      <article class="content-card"><h3>2. Prepare and manage examinations</h3><p>Teachers create and manage examinations for their assigned classes, while the school organises the examination sessions.</p></article>
      <article class="content-card"><h3>3. Candidates take their examinations</h3><p>Students sign in to access examinations made available to them. During timed sessions, the examination room shows the remaining time and saves answers automatically.</p></article>
      <article class="content-card"><h3>4. Review examination activity and results</h3><p>School administrators can monitor live candidate activity and school teams can access examination records and student result information.</p></article>
    </div>
  </section>

  <h2>Benefits of computer-based testing for Nigerian schools</h2>
  <p>Moving suitable examinations from paper to computer-based testing can reduce some recurring examination-production tasks and give school teams a clearer view of candidate activity. Actual savings depend on each school's examination format, candidate numbers, existing equipment and operating arrangements. CBT does not remove every need for printing, equipment or maintenance.</p>
  <div class="content-grid">
    <article class="content-card"><h3>Monitor live candidates</h3><p>The school administrator's live-candidate view helps staff follow candidate activity during an examination.</p></article>
    <article class="content-card"><h3>Reduce question-paper printing</h3><p>For examinations conducted online, schools may need fewer printed and photocopied question papers.</p></article>
    <article class="content-card"><h3>Manage printing-related costs</h3><p>Reducing paper-based examination production may lower some paper, toner, cartridge and photocopying expenses.</p></article>
    <article class="content-card"><h3>Support objective marking</h3><p>Computer-based workflows can make objective multiple-choice assessment easier to process than manually marking every response.</p></article>
    <article class="content-card"><h3>Prepare results more efficiently</h3><p>Digital examination records and result views can help school teams review performance without handling multiple paper scripts and records.</p></article>
    <article class="content-card"><h3>Organise examination administration</h3><p>Role-based workspaces and candidate views help organise responsibilities across school administrators and teachers.</p></article>
  </div>

  <section aria-labelledby="cbt-faq-heading">
    <h2 id="cbt-faq-heading">TUPS CBT platform: frequently asked questions</h2>
    <h3>What is TUPS CBT?</h3>
    <p>TUPS CBT is an online computer-based testing platform that helps schools manage examination workspaces, teacher-managed tests, candidate activity and examination records.</p>
    <h3>Can schools access TUPS CBT online?</h3>
    <p>Yes. TUPS CBT is browser-based and authorised users access the platform online through the TUPS CBT portal.</p>
    <h3>Which devices are supported?</h3>
    <p>TUPS CBT is designed for laptops, desktop computers and tablets. Mobile phones are not currently supported for the examination platform.</p>
    <h3>Does the examination room save student answers?</h3>
    <p>Answers are saved automatically during an examination. Timed examination sessions submit when the allocated time expires.</p>
    <h3>Who uses the TUPS CBT platform?</h3>
    <p>School administrators manage the school workspace and candidate activity, teachers prepare and manage examinations for their assigned classes, and students complete examinations made available to them.</p>
  </section>

  <h2>Access the TUPS CBT platform</h2>
  <p>Visit the TUPS CBT portal to learn more about the platform and its school workspaces. If your school is looking for CBT software in Nigeria, <a href="/contact/">contact TUPS Technologies</a> to discuss your requirements. You can also explore our <a href="/services/">other school and digital services</a>.</p>
  <p><a href="https://cbt.tupstechnologies.com/" target="_blank" rel="noopener noreferrer">Open the TUPS CBT portal</a></p>
  <section class="cta-section"><h2>Interested in TUPS CBT?</h2><p>Register your school's interest and the TUPS team will contact you about the platform.</p><button class="cta-button application-trigger" data-app="TUPS CBT" type="button">Apply for CBT</button></section>
</section>
  `,


  /* =======================================================
     ADVERTISEMENTS
  ======================================================== */

  advertisements: `
<section class="content-page">
  <h1>School Advertising and Publicity for TUPS Partner Schools</h1>
  <p>TUPS provides digital advertising opportunities for partner schools to showcase school activities, events, announcements and achievements. The advertisements area gives schools a place to present selected updates to visitors exploring the TUPS website and its partner-school network.</p>
  <div class="content-grid">
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-image"></i></div><h2>School Activities</h2><p>Showcase school events, celebrations, academic activities, competitions, special programmes and memorable moments from the school community.</p></article>
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-bullhorn"></i></div><h2>Admissions and Promotional Campaigns</h2><p>Share admissions notices, school programmes, open-day information and important announcements that a school wants its audience to see.</p></article>
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-share-nodes"></i></div><h2>Digital Exposure</h2><p>Present school news and updates in a digital format that can be viewed by parents, prospective families and other website visitors.</p></article>
  </div>
  <h2>What schools can showcase</h2><p>School publicity may include event highlights, academic milestones, student activities, school celebrations, admission information and notices about programmes. Clear images and concise descriptions help visitors understand what is happening and why it matters to the school community.</p>
  <h2>How to enquire about school publicity</h2><p>Schools interested in being featured can contact TUPS Technologies and describe the activity, announcement or campaign they would like to share. Include the school name, a short description, relevant dates and suitable images where available. TUPS can then discuss the appropriate publicity arrangement.</p>
  <p>Explore the <a href="/services/">other TUPS services</a> or <a href="/contact/">send an enquiry</a> about school advertising and publicity.</p>
</section>
  `,



  /* =======================================================
     WEB DESIGN
  ======================================================== */

  "web-design": `

    <section class="content-page">

      <h1>
        Web Design
      </h1>

      <p>
        We design modern websites for schools,
        businesses, organisations and personal
        brands.
      </p>


      <div class="content-grid">


        <article class="content-card">

          <div class="card-icon">
            <i class="fa-solid fa-desktop"></i>
          </div>

          <h3>
            Modern Websites
          </h3>

          <p>
            Professional websites designed to
            represent your organisation online.
          </p>

        </article>


        <article class="content-card">

          <div class="card-icon">
            <i class="fa-solid fa-mobile-screen"></i>
          </div>

          <h3>
            Responsive Design
          </h3>

          <p>
            Designs that adapt to different
            screen sizes and devices.
          </p>

        </article>


        <article class="content-card">

          <div class="card-icon">
            <i class="fa-solid fa-magnifying-glass"></i>
          </div>

          <h3>
            Online Visibility
          </h3>

          <p>
            Build a professional digital presence
            for your organisation.
          </p>

        </article>


      </div>

    </section>

  `,



  /* =======================================================
     GRAPHICS DESIGN
  ======================================================== */

  "graphics-design": `

    <section class="content-page">

      <h1>
        Graphics Design
      </h1>

      <p>
        Professional visual designs for
        businesses, schools and organisations.
      </p>


      <div class="content-grid">


        <article class="content-card">

          <div class="card-icon">
            <i class="fa-solid fa-id-card"></i>
          </div>

          <h3>
            Branding
          </h3>

          <p>
            Create a consistent visual identity
            for your organisation.
          </p>

        </article>


        <article class="content-card">

          <div class="card-icon">
            <i class="fa-solid fa-file-image"></i>
          </div>

          <h3>
            Flyers & Posters
          </h3>

          <p>
            Promotional graphics for events,
            announcements and campaigns.
          </p>

        </article>


        <article class="content-card">

          <div class="card-icon">
            <i class="fa-solid fa-pen-nib"></i>
          </div>

          <h3>
            Creative Design
          </h3>

          <p>
            Custom visual materials designed
            around your requirements.
          </p>

        </article>


      </div>

    </section>

  `,



  /* =======================================================
     CONTENT CREATION
  ======================================================== */

  "content-creation": `

    <section class="content-page">

      <h1>
        Content Creation
      </h1>

      <p>
        We create digital content that helps
        organisations communicate their message
        effectively.
      </p>


      <div class="content-grid">


        <article class="content-card">

          <div class="card-icon">
            <i class="fa-solid fa-camera"></i>
          </div>

          <h3>
            Visual Content
          </h3>

          <p>
            Content for school activities,
            campaigns and digital platforms.
          </p>

        </article>


        <article class="content-card">

          <div class="card-icon">
            <i class="fa-solid fa-pen"></i>
          </div>

          <h3>
            Written Content
          </h3>

          <p>
            Professional content for websites,
            announcements and promotional material.
          </p>

        </article>


        <article class="content-card">

          <div class="card-icon">
            <i class="fa-solid fa-share-nodes"></i>
          </div>

          <h3>
            Social Content
          </h3>

          <p>
            Content prepared for digital and
            social media communication.
          </p>

        </article>


      </div>

    </section>

  `,


  /* =======================================================
     CONTACT
  ======================================================== */

  contact: `
<section class="content-page">
  <h1>Contact TUPS Technologies</h1>
  <p>Contact TUPS Technologies about school management software, computer-based testing, school advertising, website design, graphics design and digital content creation. Schools can also use this page to ask about joining the TUPS partner network or to make a general enquiry.</p>
  <div class="content-grid">
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-envelope"></i></div><h2>Email</h2><p><a href="mailto:tupstechnologies@gmail.com">tupstechnologies@gmail.com</a></p><p>Send a message describing your school, organisation or project and the service you want to discuss.</p></article>
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-school"></i></div><h2>School Technology Enquiries</h2><p>Ask about TUPS School Management, including student records, attendance, fees, results and parent–teacher communication.</p><p><a href="/services/school-management/">View School Management details</a></p></article>
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-laptop"></i></div><h2>Computer-Based Testing</h2><p>Ask about TUPS CBT for school examinations, administrator workspaces, teacher examination tools and candidate activity.</p><p><a href="/cbt/">View TUPS CBT details</a></p></article>
    <article class="content-card"><div class="card-icon"><i class="fa-solid fa-globe"></i></div><h2>Digital and Creative Services</h2><p>Discuss website design, graphics design, content creation or publicity for your school or organisation.</p><p><a href="/services/">Browse TUPS services</a></p></article>
  </div>
  <section class="cta-section"><h2>Let's Work Together</h2><p>Use the enquiry form to tell us what you need. To help us understand your request, include your school or organisation name, the service of interest and a brief description of the support you are seeking.</p><button class="cta-button application-trigger" data-app="General Enquiry" type="button">Send an Enquiry</button></section>
</section>
  `,



  /* =======================================================
     FAQS
  ======================================================== */

  faqs: `
<section class="content-page">
  <h1>Frequently Asked Questions About TUPS Technologies</h1>
  <p>Find answers to common questions about TUPS School Management, TUPS CBT, school advertising and the digital services offered by TUPS Technologies. If your question is not covered here, use the <a href="/contact/">Contact page</a> to send an enquiry.</p>
  <h2 class="faq-section-heading">General TUPS Questions</h2>
  <div class="faq-list">
    <div class="faq-item"><button class="faq-question" type="button">What is TUPS School Management Software?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">TUPS School Management is a digital school administration platform designed to help schools organise student records, attendance, school fees, financial information, result computation, digital results, announcements and parent–teacher communication. Explore the <a href="/services/school-management/">TUPS School Management page</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Who can use TUPS School Management?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">The platform is designed for schools and their authorised users, including administrators, teachers, students and parents. Access is organised around the information and activities relevant to each user.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">What is TUPS CBT?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">TUPS CBT is a browser-based computer-based testing platform developed for schools. It supports school examination management, teacher examination preparation, candidate activity and examination result review. Learn more on the <a href="/cbt/">TUPS CBT platform page</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Can school administrators monitor candidates during an examination?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">The TUPS CBT school administrator workspace includes a live-candidate view that helps school staff follow candidate activity during an examination. Explore the <a href="/cbt/">CBT features for schools</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Can teachers prepare examinations with TUPS CBT?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Teachers can work with their assigned classes and use the platform's examination preparation tools to create and manage examinations for their students. See the <a href="/cbt/">TUPS CBT platform details</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Does TUPS CBT support timed examinations?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">The examination room displays the remaining time, question progress and a question navigator. Answers are saved automatically, and timed sessions submit when the time expires.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Can schools reduce paper use with computer-based testing?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">For examinations conducted online, schools may need fewer printed and photocopied question papers. Actual savings depend on the school's examination arrangements, and CBT does not remove every need for printing or equipment.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Can schools advertise their activities through TUPS?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">TUPS provides digital publicity opportunities for partner schools to showcase activities, events, announcements, admissions information and achievements. Visit <a href="/advertisements/">School Advertising and Publicity</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Does TUPS design websites?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Yes. TUPS provides website design and development services for schools, businesses, organisations and personal brands. Explore <a href="/services/web-design/">website design and development</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">What does the graphics design service cover?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">The service includes visual design for branding, flyers, posters, announcements, promotional campaigns and other communication materials for schools and organisations. See our <a href="/services/graphics-design/">graphics design service</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">What is included in digital content creation?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">TUPS creates visual, written and social content to help schools and organisations communicate activities, announcements, services and campaigns. Learn about <a href="/services/content-creation/">digital content creation</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">How can my school enquire about TUPS services?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Use the enquiry form on the Contact page or email tupstechnologies@gmail.com. Include your school name, the service you are interested in and a short description of your requirements.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">How can my school access the TUPS applications?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Use the application links on the relevant product pages to visit the TUPS School Management or TUPS CBT portal. You can also submit an enquiry to discuss your school's interest.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">How can I contact TUPS Technologies?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Email tupstechnologies@gmail.com or use the enquiry form on the <a href="/contact/">Contact page</a> to send a message about a product or service.</div></div></div>

    <h2 class="faq-section-heading">TUPS School Management</h2>
    <div class="faq-item"><button class="faq-question" type="button">What school activities can TUPS School Management support?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">The available modules cover student information, attendance recording, fee and financial monitoring, result computation, digital result access, announcements and parent–teacher communication. <a href="/services/school-management/">Explore TUPS School Management</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Can parents access school information through TUPS School Management?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Yes. The platform includes a parent-facing area for relevant student information, school updates, announcements and communication. See the <a href="/services/school-management/">School Management features</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Does TUPS School Management include attendance and result tools?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Yes. Schools can record student arrival and departure, manage report-card templates and broadsheet records, and use the programmed result workflow. Explore <a href="/services/school-management/">TUPS School Management</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">How can a school enquire about TUPS School Management?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Use the application enquiry button on the <a href="/services/school-management/">School Management page</a> or visit the <a href="/contact/">Contact page</a> to send your school's interest to TUPS Technologies.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Where can I learn about TUPS CBT?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Visit the <a href="/cbt/">TUPS CBT platform page</a> to learn about the separate computer-based examination solution.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">What is TUPS School Management?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">It is a web-based school management platform that helps Nigerian schools organise student information, attendance, school fee records, academic results and communication.</div></div></div>
    <h2 class="faq-section-heading">TUPS CBT</h2>
    <div class="faq-item"><button class="faq-question" type="button">Can schools access TUPS CBT online?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Yes. TUPS CBT is browser-based and authorised users access the platform online through the <a href="https://cbt.tupstechnologies.com/" target="_blank" rel="noopener noreferrer">TUPS CBT portal</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Which devices are supported by TUPS CBT?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">TUPS CBT is designed for laptops, desktop computers and tablets. Mobile phones are not currently supported for the examination platform.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Does the TUPS CBT examination room save student answers?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">Answers are saved automatically during an examination. Timed examination sessions submit when the allocated time expires.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">Who uses the TUPS CBT platform?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">School administrators manage the school workspace and candidate activity, teachers prepare and manage examinations for their assigned classes, and students complete examinations made available to them. Learn more on the <a href="/cbt/">TUPS CBT page</a>.</div></div></div>
    <div class="faq-item"><button class="faq-question" type="button">What is TUPS CBT?<i class="fa-solid fa-chevron-down"></i></button><div class="faq-answer"><div class="faq-answer-inner">TUPS CBT is an online computer-based testing platform that helps schools manage examination workspaces, teacher-managed tests, candidate activity and examination records.</div></div></div>
  </div>
</section>
  `

};



/* =========================================================
   SCHOOL DATA
========================================================= */

const schools = {
  "tender-lilies": {
    shortName: "TLRA",
    name: "Tender Lilies Royal Academy",
    description: "Tender Lilies Royal Academy is one of the schools in the TUPS partner network.",
    message: "School profile, activities, photographs, announcements and other information will be displayed here once the school content is supplied."
  },
  "angelite": {
    shortName: "AI",
    name: "Angelite International School",
    logo: "images/LOGO.jpeg",
    description: "Angelite International School is one of the schools in the TUPS partner network.",
    message: "School profile, activities, photographs, announcements and other information will be displayed here once the school content is supplied."
  },
  "childrens-world": {
    shortName: "CWA",
    name: "Children's World Academy",
    logo: "images/cwa-school-logo.webp",
    description: "Children's World Academy is one of the schools in the TUPS partner network.",
    message: "School profile, activities, photographs, announcements and other information will be displayed here once the school content is supplied."
  },
  "lead-british": {
    shortName: "LBIS",
    name: "Lead British International School",
    logo: "images/lbis.jpg",
    website: "https://www.lbis.org",
    description: "Lead British International School is one of the schools in the TUPS partner network.",
    message: "School profile, activities, photographs, announcements and other information will be displayed here once the school content is supplied."
  },
  "premier-international": {
    shortName: "PIS",
    name: "Premier International School",
    logo: "images/pis logo.jfif",
    website: "https://www.premierinternationalschool.org",
    description: "Premier International School is one of the schools in the TUPS partner network.",
    message: "School profile, activities, photographs, announcements and other information will be displayed here once the school content is supplied."
  }
};


/* =========================================================
   LOAD PAGE
========================================================= */


/* =========================================================
   SEO-FRIENDLY PAGE ROUTING
========================================================= */
const SEO_ROUTE_CONFIG = {
  "home": {
    "path": "/",
    "title": "TUPS Technologies | School Management, CBT & Digital Services",
    "description": "TUPS Technologies provides school management software, computer-based testing, school advertising, website design and digital services.",
    "image": "/images/home-real-exam.webp"
  },
  "about": {
    "path": "/about/",
    "title": "About TUPS Technologies | School Technology Solutions",
    "description": "Learn about TUPS Technologies, our work in school technology, digital solutions and the team building practical tools for schools and organisations.",
    "image": "/images/Obaino.webp"
  },
  "services": {
    "path": "/services/",
    "title": "Our Services | TUPS Technologies",
    "description": "Explore TUPS school management software, computer-based testing, school advertising, website design, graphics design and digital content services."
  },
  "cbt": {
    "path": "/cbt/",
    "title": "CBT Platform in Nigeria for Schools | TUPS CBT",
    "description": "TUPS CBT is a computer-based test platform for Nigerian schools. Manage school workspaces, teacher-led exams, live candidates and student results online.",
    "image": "/images/home-cbt.webp"
  },
  "advertisements": {
    "path": "/advertisements/",
    "title": "School Advertising & Publicity | TUPS Technologies",
    "description": "Showcase school activities, events, announcements and achievements through TUPS Technologies school advertising and publicity services.",
    "image": "/images/lbis_admission.jpg"
  },
  "faqs": {
    "path": "/faqs/",
    "title": "Frequently Asked Questions | TUPS Technologies",
    "description": "Find answers to common questions about TUPS school management software, TUPS CBT, school advertising and digital services."
  },
  "contact": {
    "path": "/contact/",
    "title": "Contact TUPS Technologies | Get in Touch",
    "description": "Contact TUPS Technologies about school management software, computer-based testing, school publicity, website design and other digital services."
  },
  "school-management": {
    "path": "/services/school-management/",
    "title": "School Management Software in Nigeria | TUPS Technologies",
    "description": "TUPS School Management is a school management system for Nigerian schools, with tools for student records, attendance, school fees, results and parent–teacher communication.",
    "image": "/images/tups-school-management-mobile-login.jpg"
  },
  "web-design": {
    "path": "/services/web-design/",
    "title": "Website Design & Development | TUPS Technologies",
    "description": "TUPS Technologies designs modern, responsive websites for schools, businesses, organisations and personal brands."
  },
  "graphics-design": {
    "path": "/services/graphics-design/",
    "title": "Graphics Design Services | TUPS Technologies",
    "description": "Explore professional visual design services from TUPS Technologies, including branding, flyers, posters and custom graphics for schools, businesses and organisations."
  },
  "content-creation": {
    "path": "/services/content-creation/",
    "title": "Digital Content Creation | TUPS Technologies",
    "description": "TUPS Technologies creates visual, written and social media content to help organisations communicate their message effectively.",
    "image": "/images/tups-logo-transparent.png"
  }
};
function getPageFromLocation(){
 const parts=window.location.pathname.split("/").filter(Boolean);
 const pathname=parts.length?"/"+parts.join("/")+"/":"/";
 return Object.keys(SEO_ROUTE_CONFIG).find(key=>SEO_ROUTE_CONFIG[key].path===pathname)||"home";
}
function updatePageMetadata(pageName){
 const config=SEO_ROUTE_CONFIG[pageName]||SEO_ROUTE_CONFIG.home;
 document.title=config.title;
 let description=document.querySelector('meta[name="description"]');
 if(!description){description=document.createElement("meta");description.name="description";document.head.appendChild(description);}
 description.setAttribute("content",config.description);
 let canonical=document.querySelector('link[rel="canonical"]');
 if(!canonical){canonical=document.createElement("link");canonical.rel="canonical";document.head.appendChild(canonical);}
 canonical.href="https://info.tupstechnologies.com"+config.path;
 const imageUrl="https://info.tupstechnologies.com"+(config.image||"/images/tups-logo-transparent.png");
 const tags=[
  ["property","og:title",config.title],["property","og:description",config.description],
  ["property","og:url","https://info.tupstechnologies.com"+config.path],["property","og:type","website"],
  ["property","og:site_name","TUPS Technologies"],["property","og:image",imageUrl],
  ["name","twitter:card","summary_large_image"],["name","twitter:title",config.title],
  ["name","twitter:description",config.description],["name","twitter:image",imageUrl]
 ];
 tags.forEach(([attribute,key,value])=>{
  let tag=document.querySelector('meta['+attribute+'="'+key+'"]');
  if(!tag){tag=document.createElement("meta");tag.setAttribute(attribute,key);document.head.appendChild(tag);}
  tag.setAttribute("content",value);
 });
}
function loadPage(pageName, options = {}) {
  if (!pages[pageName]) pageName = "home";
  contentArea.innerHTML = pages[pageName];
  updateNavigation(pageName);
  updatePageMetadata(pageName);
  const route = SEO_ROUTE_CONFIG[pageName];
  if (route && options.updateHistory !== false && window.location.pathname !== route.path) {
    window.history.pushState({ tupsPage: pageName }, "", route.path);
  }
  if (options.scroll !== false) window.scrollTo({ top: 0, behavior: "smooth" });
  initializePageFeatures();
}


/* =========================================================
   NAVIGATION STATE
========================================================= */

function updateNavigation(pageName) {


  navButtons.forEach(button => {

    button.classList.remove("active");

  });


  const activeButton =
    document.querySelector(
      `.nav-button[data-page="${pageName}"]`
    );


  if (activeButton) {

    activeButton.classList.add("active");

  }


  schoolButtons.forEach(button => {

    button.classList.remove("active");

  });

}



/* =========================================================
   NAV BUTTON EVENTS
========================================================= */

navButtons.forEach(button => {


  button.addEventListener(
    "click",
    function () {

      const page =
        this.dataset.page;

      loadPage(page);

    }
  );


});



/* =========================================================
   SCHOOL BUTTON EVENTS
========================================================= */

schoolButtons.forEach(button => {


  button.addEventListener(
    "click",
    function () {

      const schoolId = this.dataset.school;

      if (schoolId === "more-schools") {
        const extraSchools = document.getElementById("additional-partner-schools");
        const expanded = this.getAttribute("aria-expanded") === "true";
        if (extraSchools) extraSchools.hidden = expanded;
        this.setAttribute("aria-expanded", String(!expanded));
        this.querySelector("span").textContent = expanded
          ? "More Partner Schools"
          : "Fewer Partner Schools";
        const icon = this.querySelector(".school-logo-placeholder i");
        if (icon) icon.className = expanded ? "fa-solid fa-plus" : "fa-solid fa-minus";
        return;
      }

      loadSchool(schoolId);

    }
  );


});
/* =========================================================
   TUPS PLAY ZONE — EXTERNAL GAME EMBEDS
========================================================= */

const TUPS_PLAY_ZONE_GAMES = {
  puzzles: { title: "Puzzle Games", url: "https://teentrust.ng/quiz/", icon: "fa-puzzle-piece", description: "Explore puzzles and brain challenges." },
  "word-games": { title: "Word Games", url: "https://teentrust.ng/quiz/", icon: "fa-font", description: "Play word games and vocabulary challenges." },
  scrabble: { title: "Scrabble", url: "https://playscrabble.com/", icon: "fa-spell-check", description: "Play Scrabble online." },
  chess: { title: "Chess", url: "https://localchess.online/embed/", icon: "fa-chess-knight", description: "Play chess online." }
};

function renderPlayZoneMenu() {
  if (!contentArea) return;
  const gameCards = Object.entries(TUPS_PLAY_ZONE_GAMES).map(([key, game]) => `
    <button type="button" class="play-zone-launch-card" data-game="${key}">
      <span class="play-zone-launch-icon"><i class="fa-solid ${game.icon}"></i></span>
      <span class="play-zone-launch-copy"><strong>${game.title}</strong><small>${game.description}</small></span>
      <i class="fa-solid fa-arrow-right play-zone-launch-arrow"></i>
    </button>
  `).join("");
  contentArea.innerHTML = `
    <section class="content-page play-zone-page">
      <header class="play-zone-page-header">
        <span class="play-zone-page-icon"><i class="fa-solid fa-gamepad"></i></span>
        <div><h2>TUPS Play Zone</h2><p>Choose a game to open it inside this TUPS content area.</p></div>
      </header>
      <div class="play-zone-launch-grid">${gameCards}</div>
    </section>
  `;
}

function renderPlayZoneGame(gameKey) {
  if (!contentArea) return;
  const game = TUPS_PLAY_ZONE_GAMES[gameKey];
  if (!game) return;
  contentArea.innerHTML = `
    <section class="content-page play-zone-page">
      <div class="play-zone-toolbar">
        <button type="button" class="play-zone-back-button" data-games-back><i class="fa-solid fa-arrow-left"></i> Back to Play Zone</button>
        <div class="play-zone-current-game"><i class="fa-solid ${game.icon}"></i><h2>${game.title}</h2></div>
      </div>
      <div class="play-zone-embed-shell">
        <iframe class="play-zone-iframe" src="${game.url}" title="${game.title} — TUPS Play Zone" loading="eager" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen; autoplay; gamepad" allowfullscreen></iframe>
      </div>
      <p class="play-zone-embed-note">This game is provided by an external website. If it does not display here, the provider may restrict iframe embedding; we will check for a compatible alternative before changing the card to open in a new tab.</p>
    </section>
  `;
}

document.addEventListener("click", function (event) {
  const gameButton = event.target.closest("[data-game]");
  if (gameButton) { event.preventDefault(); renderPlayZoneGame(gameButton.dataset.game); return; }
  const backButton = event.target.closest("[data-games-back]");
  if (backButton) { event.preventDefault(); renderPlayZoneMenu(); }
});


/* =========================================================
   TUPS EDUCATION HUB MODULE EVENTS
========================================================= */

document.addEventListener(
  "click",
  async function (event) {

    const hubButton =
      event.target.closest("[data-hub]");

    if (!hubButton) return;

    const hubName =
  hubButton.dataset.hub;

const studentResourceAction = hubButton.textContent.trim();

if (
  hubName === "student-resources" &&
  !["Past Questions", "Study Materials"].includes(studentResourceAction)
) return;

if (
  hubName !== "news" &&
  hubName !== "gist" &&
  hubName !== "timetable" &&
  hubName !== "teacher-resources" &&
  hubName !== "games" &&
  hubName !== "cbt-practice" &&
  hubName !== "student-resources"
) return;

    event.preventDefault();

    if (hubName === "cbt-practice") {
      window.open("https://teentrust.ng/cbt/", "_blank", "noopener,noreferrer");
      return;
    }

    if (hubName === "student-resources") {
      const module = await import("./student-resources.js?v=20261228-study-materials-1");
      if (studentResourceAction === "Study Materials") {
        module.loadStudentStudyMaterials();
      } else {
        module.loadStudentPastQuestions();
      }
      return;
    }

    try {
      if (hubName === "games") {
        renderPlayZoneMenu();
        return;
      }

      if (hubName === "news") {

  const module =
    await import(
      "./education-news.js"
    );

  module.loadEducationNews();

}


if (hubName === "gist") {

  const module =
    await import(
      "./school-gist.js"
    );

  module.loadSchoolGist();

}

if (hubName === "timetable") {

  const module =
    await import(
      "./timetable.js"
    );

  module.loadTimetableGenerator();

}

if (hubName === "teacher-resources") {

  const module =
    await import(
      "./teacher-resources.js?v=20261218-international-portals"
    );

  module.loadTeacherResources(
    hubButton.textContent
  );

}


    } catch (error) {

      console.error(
        "TUPS Education Hub module failed to load:",
        error
      );

      if (contentArea) {

        contentArea.innerHTML = `
          <section class="content-page">
            <div class="content-card">
              <div class="card-icon">
                <i class="fa-solid fa-triangle-exclamation"></i>
              </div>
              <h2>Education News</h2>
              <p>
                The Education News service could not
                be loaded at this time. Please try again.
              </p>
            </div>
          </section>
        `;
      }
    }
  }
);

/* =========================================================
   SERVICE MENU BUTTON EVENTS
========================================================= */

document
  .querySelectorAll(
    ".service-menu button[data-page]"
  )
  .forEach(button => {

    button.addEventListener(
      "click",
      function () {

        const page =
          this.dataset.page;

        loadPage(page);

      }
    );

  });

/* =========================================================
   LOAD SCHOOL
========================================================= */


function loadSchool(schoolId) {
  const school = schools[schoolId];
  if (!school) return;

  schoolButtons.forEach(button => button.classList.remove("active"));
  const selectedSchool = document.querySelector('.school-item[data-school="' + schoolId + '"]');
  if (selectedSchool) selectedSchool.classList.add("active");
  navButtons.forEach(button => button.classList.remove("active"));

  const placeholder = "images/school-activity-placeholder.svg";
  const galleryItems = [1, 2, 3, 4];

  contentArea.innerHTML = `
    <section class="content-page partner-school-profile">
      <div class="school-page-header">
        <div class="large-school-logo">
          ${school.logo ? `<img src="${school.logo}" alt="${school.name} logo">` : school.shortName}
        </div>
        <div><h2>${school.name}</h2><p>${school.description}</p></div>
      </div>

      ${school.website ? `
        <div class="school-website-action">
          <a class="school-website-button" href="${school.website}" target="_blank" rel="noopener noreferrer">
            Visit School Website <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      ` : ""}

      <section class="school-profile-section school-about-section">
        <div class="school-profile-section-heading">
          <span class="school-profile-section-icon"><i class="fa-solid fa-school"></i></span>
          <h3>About ${school.name}</h3>
        </div>
        <div class="school-profile-about-card"><p>${school.message}</p></div>
      </section>

      <section class="school-profile-section school-activities-section">
        <div class="school-profile-section-heading">
          <span class="school-profile-section-icon"><i class="fa-solid fa-images"></i></span>
          <div><h3>School Activities</h3><p>Photos and highlights from school life will appear here.</p></div>
        </div>

        <div class="school-activity-gallery" aria-label="${school.name} activity photo gallery">
          ${galleryItems.map(item => `
            <figure class="school-activity-gallery-item">
              <button type="button" class="school-activity-image-open" aria-label="View activity photo ${item} full screen"><img src="${placeholder}" alt="School activity photo placeholder ${item}" loading="lazy" decoding="async"></button>
              <figcaption>Activity photo ${item} · Awaiting school photos</figcaption>
            </figure>
          `).join("")}
        </div>

        <div class="school-activity-carousel" data-school-carousel>
          <div class="school-activity-carousel-heading">
            <h4>Activity Photo Carousel</h4><span data-school-carousel-count>1 / 4</span>
          </div>
          <div class="school-activity-carousel-frame">
            <button class="school-activity-carousel-control" type="button" data-school-carousel-prev aria-label="Previous activity photo"><i class="fa-solid fa-chevron-left"></i></button>
            <figure class="school-activity-carousel-slide">
              <button type="button" class="school-activity-image-open school-carousel-image-open" aria-label="View activity photo full screen"><img src="${placeholder}" alt="${school.name} activity photo placeholder 1" data-school-carousel-image></button>
              <figcaption data-school-carousel-caption>Activity photo 1 · Awaiting school photos</figcaption>
            </figure>
            <button class="school-activity-carousel-control" type="button" data-school-carousel-next aria-label="Next activity photo"><i class="fa-solid fa-chevron-right"></i></button>
          </div>
          <div class="school-activity-carousel-dots" aria-label="Choose activity photo">
            ${galleryItems.map((item, index) => `
              <button type="button" class="school-activity-carousel-dot${index === 0 ? " active" : ""}" data-school-carousel-dot="${index}" aria-label="Show activity photo ${item}" aria-pressed="${index === 0 ? "true" : "false"}"></button>
            `).join("")}
          </div>
        </div>
        <p class="school-gallery-placeholder-note"><i class="fa-regular fa-image"></i> These are temporary placeholders. They will be replaced with authentic photographs when you provide each school's images.</p>
      </section>

      <section class="cta-section">
        <h3>Powered by TUPS Technologies</h3>
        <p>Smart technology supporting modern school administration.</p>
      </section>
    </section>
  `;


  const openActivityLightbox = imageElement => {
    if (!imageElement) return;
    const overlay = document.createElement("div");
    overlay.className = "school-activity-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Full-screen school activity photo");
    overlay.innerHTML = '<button type="button" class="school-activity-lightbox-close" aria-label="Close full-screen photo"><i class="fa-solid fa-xmark"></i></button><img class="school-activity-lightbox-image" alt=""><p class="school-activity-lightbox-caption"></p>';
    const fullImage = overlay.querySelector(".school-activity-lightbox-image");
    fullImage.src = imageElement.currentSrc || imageElement.src;
    fullImage.alt = imageElement.alt;
    overlay.querySelector(".school-activity-lightbox-caption").textContent = imageElement.alt;
    const closeButton = overlay.querySelector(".school-activity-lightbox-close");
    const onKeydown = event => { if (event.key === "Escape") closeLightbox(); };
    const closeLightbox = () => {
      overlay.remove();
      document.removeEventListener("keydown", onKeydown);
    };
    closeButton.addEventListener("click", closeLightbox);
    overlay.addEventListener("click", event => { if (event.target === overlay) closeLightbox(); });
    document.addEventListener("keydown", onKeydown);
    document.body.appendChild(overlay);
    closeButton.focus();
  };

  contentArea.querySelectorAll(".school-activity-image-open").forEach(button => {
    button.addEventListener("click", () => openActivityLightbox(button.querySelector("img")));
  });

  const carousel = contentArea.querySelector("[data-school-carousel]");
  if (carousel) {
    const image = carousel.querySelector("[data-school-carousel-image]");
    const caption = carousel.querySelector("[data-school-carousel-caption]");
    const count = carousel.querySelector("[data-school-carousel-count]");
    const dots = Array.from(carousel.querySelectorAll("[data-school-carousel-dot]"));
    let activeSlide = 0;
    const showSlide = index => {
      activeSlide = (index + galleryItems.length) % galleryItems.length;
      image.alt = school.name + " activity photo placeholder " + (activeSlide + 1);
      caption.textContent = "Activity photo " + (activeSlide + 1) + " · Awaiting school photos";
      count.textContent = (activeSlide + 1) + " / " + galleryItems.length;
      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === activeSlide;
        dot.classList.toggle("active", active);
        dot.setAttribute("aria-pressed", String(active));
      });
    };
    carousel.querySelector("[data-school-carousel-prev]").addEventListener("click", () => showSlide(activeSlide - 1));
    carousel.querySelector("[data-school-carousel-next]").addEventListener("click", () => showSlide(activeSlide + 1));
    dots.forEach((dot, index) => dot.addEventListener("click", () => showSlide(index)));
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* =========================================================
   PAGE-SPECIFIC FEATURES
========================================================= */

function initializePageFeatures() {

  initializeHomePromoSlider();

  initializePartnerSchoolsCarousel();

  initializeHeroButtons();

  initializeFAQ();

  initializeApplicationButtons();

  initializeCBTImageLightbox();

}

/* =========================================================
   CBT GALLERY IMAGE LIGHTBOX
========================================================= */

function initializeCBTImageLightbox() {
  const galleryImages = document.querySelectorAll(".tups-app-gallery .tups-app-image img");
  if (!galleryImages.length) return;

  // Mark only the CBT landing page so its post-gallery cards can be styled
  // without changing cards on the School Management page or elsewhere.
  const cbtGalleryHeading = document.getElementById("cbt-gallery-heading");
  const cbtLandingPage = cbtGalleryHeading
    ? cbtGalleryHeading.closest(".content-page")
    : null;

  if (cbtLandingPage) {
    cbtLandingPage.classList.add("cbt-landing-page");
  }

  if (!document.getElementById("tups-cbt-gallery-lightbox-styles")) {
    const galleryStyles = document.createElement("style");
    galleryStyles.id = "tups-cbt-gallery-lightbox-styles";
    galleryStyles.textContent = `
      .cta-section h2, .cta-section h3 { color: #ffffff; }
      .cbt-landing-page > .content-grid .content-card {
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
      }
      .cbt-landing-page > .content-grid .content-card:hover {
        box-shadow: 0 10px 24px rgba(0, 0, 0, 0.16);
      }
      .tups-app-image img[role="button"] { cursor: zoom-in; }
      .tups-app-image img[role="button"]:focus-visible { outline: 3px solid var(--tups-blue); outline-offset: -3px; }
      .tups-image-lightbox { position: fixed; inset: 0; z-index: 5000; display: none; align-items: center; justify-content: center; padding: 30px; background: rgba(0,0,0,.94); }
      .tups-image-lightbox.show { display: flex; }
      .tups-image-lightbox-preview { display: block; max-width: 96vw; max-height: 92vh; width: auto; height: auto; object-fit: contain; box-shadow: 0 12px 50px rgba(0,0,0,.55); }
      .tups-image-lightbox-close { position: absolute; top: 18px; right: 22px; width: 46px; height: 46px; border: 0; border-radius: 50%; background: #fff; color: #111; font-size: 32px; line-height: 1; cursor: pointer; }
      body.tups-image-lightbox-open { overflow: hidden; }
      @media (max-width: 600px) { .tups-image-lightbox { padding: 12px; } .tups-image-lightbox-close { top: 10px; right: 10px; } }
    `;
    document.head.appendChild(galleryStyles);
  }

  let lightbox = document.getElementById("tups-image-lightbox");
  if (!lightbox) {
    lightbox = document.createElement("div");
    lightbox.id = "tups-image-lightbox";
    lightbox.className = "tups-image-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Full-screen CBT gallery image");
    lightbox.innerHTML = '<button class="tups-image-lightbox-close" type="button" aria-label="Close image">&times;</button><img class="tups-image-lightbox-preview" alt="">';
    document.body.appendChild(lightbox);

    const closeLightbox = () => {
      lightbox.classList.remove("show");
      document.body.classList.remove("tups-image-lightbox-open");
      const preview = lightbox.querySelector(".tups-image-lightbox-preview");
      preview.removeAttribute("src");
      preview.alt = "";
    };

    lightbox.querySelector(".tups-image-lightbox-close").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && lightbox.classList.contains("show")) closeLightbox();
    });
  }

  galleryImages.forEach(image => {
    image.setAttribute("tabindex", "0");
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", "View " + (image.alt || "gallery image") + " full screen");

    const openImage = () => {
      const preview = lightbox.querySelector(".tups-image-lightbox-preview");
      preview.src = image.currentSrc || image.src;
      preview.alt = image.alt || "TUPS CBT gallery image";
      lightbox.classList.add("show");
      document.body.classList.add("tups-image-lightbox-open");
      lightbox.querySelector(".tups-image-lightbox-close").focus();
    };

    image.onclick = openImage;
    image.onkeydown = event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openImage();
      }
    };
  });
}



/* =========================================================
   HOME PROMO SLIDER
========================================================= */

let homePromoInterval;


function initializeHomePromoSlider() {

  clearInterval(homePromoInterval);


  const slides =
    document.querySelectorAll(
      ".home-promo-slide"
    );


  const dots =
    document.querySelectorAll(
      ".home-promo-dot"
    );


  if (!slides.length) return;


  let currentSlide = 0;


  function showPromoSlide(index) {

    slides.forEach(
      slide =>
        slide.classList.remove("active")
    );


    dots.forEach(
      dot =>
        dot.classList.remove("active")
    );


    slides[index].classList.add("active");


    if (dots[index]) {

      dots[index].classList.add("active");

    }


    currentSlide = index;

  }


  dots.forEach(
    (dot, index) => {

      dot.addEventListener(
        "click",
        () => {

          showPromoSlide(index);

        }
      );

    }
  );


  homePromoInterval =
    setInterval(
      () => {

        currentSlide =
          (currentSlide + 1) %
          slides.length;

        showPromoSlide(currentSlide);

      },
      5000
    );

}

/* =========================================================
   PARTNER SCHOOLS CAROUSEL
========================================================= */

let partnerCarouselInterval;


function initializePartnerSchoolsCarousel() {

  clearInterval(partnerCarouselInterval);


  const track =
    document.getElementById(
      "partner-carousel-track"
    );


  const viewport =
    document.querySelector(
      ".partner-carousel-viewport"
    );


  const cards =
    document.querySelectorAll(
      ".partner-school-card"
    );


  const prevButton =
    document.querySelector(
      ".partner-carousel-prev"
    );


  const nextButton =
    document.querySelector(
      ".partner-carousel-next"
    );


  const dots =
    document.querySelectorAll(
      ".partner-carousel-dot"
    );


  if (
    !track ||
    !viewport ||
    !cards.length
  ) {

    return;

  }


  let currentSlide = 0;

  let cardsPerView = 2;

  let autoSlidePaused = false;


  function updateCardsPerView() {

    cardsPerView =
      window.innerWidth <= 600
        ? 1
        : 2;

  }


  function showPartnerSlide(index) {

    updateCardsPerView();


    const maxSlide =
      Math.max(
        0,
        cards.length -
        cardsPerView
      );


    currentSlide =
      Math.max(
        0,
        Math.min(index, maxSlide)
      );


    const cardWidth =
      cards[0].getBoundingClientRect().width;


    const gap =
      parseFloat(
        getComputedStyle(track).gap
      ) || 0;


    const offset =
      currentSlide *
      (cardWidth + gap);


    track.style.transform =
      `translate3d(-${offset}px, 0, 0)`;


    dots.forEach(
      dot => {

        dot.classList.remove(
          "active"
        );

      }
    );


    const dotIndex =
      Math.min(
        currentSlide,
        dots.length - 1
      );


    if (dots[dotIndex]) {

      dots[dotIndex].classList.add(
        "active"
      );

    }

  }


  function nextPartnerSlide() {

    updateCardsPerView();


    const maxSlide =
      Math.max(
        0,
        cards.length -
        cardsPerView
      );


    if (
      currentSlide >= maxSlide
    ) {

      showPartnerSlide(0);

    } else {

      showPartnerSlide(
        currentSlide + 1
      );

    }

  }


  function startAutoSlide() {

    clearInterval(
      partnerCarouselInterval
    );


    partnerCarouselInterval =
      setInterval(
        () => {

          if (!autoSlidePaused) {

            nextPartnerSlide();

          }

        },
        5000
      );

  }


  if (prevButton) {

    prevButton.addEventListener(
      "click",
      () => {

        showPartnerSlide(
          currentSlide - 1 < 0
            ? cards.length - cardsPerView
            : currentSlide - 1
        );

        startAutoSlide();

      }
    );

  }


  if (nextButton) {

    nextButton.addEventListener(
      "click",
      () => {

        nextPartnerSlide();

        startAutoSlide();

      }
    );

  }


  dots.forEach(
    (dot, index) => {

      dot.addEventListener(
        "click",
        () => {

          showPartnerSlide(index);

          startAutoSlide();

        }
      );

    }
  );


  const carousel =
    document.querySelector(
      ".partner-carousel-section"
    );


  if (carousel) {

    carousel.addEventListener(
      "mouseenter",
      () => {

        autoSlidePaused = true;

      }
    );


    carousel.addEventListener(
      "mouseleave",
      () => {

        autoSlidePaused = false;

      }
    );

  }


  /* =======================================================
     TOUCH / SWIPE SUPPORT
  ======================================================== */

  let touchStartX = 0;

  let touchEndX = 0;


  viewport.addEventListener(
    "touchstart",
    event => {

      touchStartX =
        event.changedTouches[0].screenX;

    },
    { passive: true }
  );


  viewport.addEventListener(
    "touchend",
    event => {

      touchEndX =
        event.changedTouches[0].screenX;


      const swipeDistance =
        touchStartX - touchEndX;


      if (
        Math.abs(swipeDistance) < 45
      ) {

        return;

      }


      if (swipeDistance > 0) {

        nextPartnerSlide();

      } else {

        showPartnerSlide(
          currentSlide - 1 < 0
            ? cards.length - cardsPerView
            : currentSlide - 1
        );

      }


      startAutoSlide();

    },
    { passive: true }
  );


  window.addEventListener(
    "resize",
    () => {

      showPartnerSlide(
        currentSlide
      );

    }
  );


  updateCardsPerView();

  showPartnerSlide(0);

  startAutoSlide();

}

/* =========================================================
   HERO BUTTONS
========================================================= */

function initializeHeroButtons() {


  document
    .querySelectorAll(
      "[data-page-action]"
    )
    .forEach(button => {


      button.addEventListener(
        "click",
        () => {

          loadPage(
            button.dataset.pageAction
          );

        }
      );


    });

}



/* =========================================================
   FAQ ACCORDION
========================================================= */

function initializeFAQ() {


  const faqItems =
    document.querySelectorAll(
      ".faq-item"
    );


  faqItems.forEach(item => {


    const question =
      item.querySelector(
        ".faq-question"
      );


    const answer =
      item.querySelector(
        ".faq-answer"
      );


    question.addEventListener(
      "click",
      () => {


        const isOpen =
          item.classList.contains(
            "open"
          );


        faqItems.forEach(otherItem => {

          otherItem.classList.remove(
            "open"
          );


          const otherAnswer =
            otherItem.querySelector(
              ".faq-answer"
            );


          if (otherAnswer) {

            otherAnswer.style.maxHeight =
              null;

          }

        });


        if (!isOpen) {


          item.classList.add(
            "open"
          );


          answer.style.maxHeight =
            answer.scrollHeight +
            "px";


        }


      }
    );


  });

}



/* =========================================================
   APPLICATION BUTTONS
========================================================= */

function initializeApplicationButtons() {


  document
    .querySelectorAll(
      ".application-trigger"
    )
    .forEach(button => {


      button.addEventListener(
        "click",
        () => {

          openApplicationModal(
            button.dataset.app
          );

        }
      );


    });

}



/* =========================================================
   OPEN APPLICATION MODAL
========================================================= */

function openApplicationModal(
  appName
) {


  selectedApp.value =
    appName;


  applicationTitle.textContent =
    appName;


  applicationModal.classList.add(
    "show"
  );


  document.body.style.overflow =
    "hidden";

}



/* =========================================================
   CLOSE APPLICATION MODAL
========================================================= */

function closeApplicationModal() {


  applicationModal.classList.remove(
    "show"
  );


  document.body.style.overflow =
    "";

}



/* =========================================================
   MODAL BUTTONS
========================================================= */

if (modalClose) {

  modalClose.addEventListener(
    "click",
    closeApplicationModal
  );

}


if (modalCancel) {

  modalCancel.addEventListener(
    "click",
    closeApplicationModal
  );

}



applicationModal.addEventListener(
  "click",
  function (event) {


    if (
      event.target ===
      applicationModal
    ) {

      closeApplicationModal();

    }

  }
);



/* =========================================================
   APPLICATION FORM
========================================================= */

if (applicationForm) {

  applicationForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const app = selectedApp.value || "General Enquiry";
    const name = document.getElementById("visitor-name").value.trim();
    const phone = document.getElementById("visitor-phone").value.trim();
    const email = document.getElementById("visitor-email").value.trim();
    const message = document.getElementById("visitor-message").value.trim();

    if (!name || !phone || !email || !message) {
      alert("Please complete all required fields.");
      return;
    }

    const submitButton = applicationForm.querySelector('button[type="submit"]');
    const originalButtonHTML = submitButton ? submitButton.innerHTML : "";
    let statusMessage = applicationForm.querySelector("#application-submit-status");

    if (!statusMessage) {
      statusMessage = document.createElement("p");
      statusMessage.id = "application-submit-status";
      statusMessage.setAttribute("role", "status");
      statusMessage.setAttribute("aria-live", "polite");
      statusMessage.style.cssText =
        "display:none;margin:0 0 16px;padding:12px 14px;border-radius:8px;font-size:14px;line-height:1.5;";
      const formActions = applicationForm.querySelector(".form-actions");
      if (formActions) applicationForm.insertBefore(statusMessage, formActions);
      else applicationForm.appendChild(statusMessage);
    }

    function showSubmissionStatus(text) {
      statusMessage.textContent = text;
      statusMessage.style.display = "block";
      statusMessage.style.background = "#fff1f0";
      statusMessage.style.color = "#a12622";
      statusMessage.style.border = "1px solid #f3b8b5";
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute("aria-busy", "true");
      submitButton.textContent = "Submitting...";
    }
    statusMessage.style.display = "none";
    statusMessage.textContent = "";

    try {
      const response = await fetch(
        "https://lbeogliqawtqigipwjuh.supabase.co/functions/v1/submit-website-application",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxiZW9nbGlxYXd0cWlnaXB3anVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODcyNzM1NDYsImV4cCI6MjEwMjg0OTU0Nn0.oBIV9Pzi4ajRgwdUt3tWEN1bl1O21TztLd_3hJmsy9M",
            "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxiZW9nbGlxYXd0cWlnaXB3anVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODcyNzM1NDYsImV4cCI6MjEwMjg0OTU0Nn0.oBIV9Pzi4ajRgwdUt3tWEN1bl1O21TztLd_3hJmsy9M"
          },
          body: JSON.stringify({
            application_type: app,
            full_name: name,
            phone: phone,
            email: email,
            message: message
          })
        }
      );

      let result = {};
      try {
        result = await response.json();
      } catch (_) {
        result = {};
      }

      if (!response.ok || result.success !== true) {
        showSubmissionStatus(
          result && result.message
            ? result.message
            : "We could not submit your enquiry. Please try again. Your form details have been kept."
        );
        return;
      }

      // Record only a successful server-confirmed enquiry submission.
      // Do not send form values or other personal data to Google Analytics.
      if (typeof window.gtag === "function") {
        window.gtag("event", "contact_enquiry_submit", {
          transport_type: "beacon"
        });
      }

      if (result.email_sent === false) {
        alert(
          "Thank you, " + name +
          ". Your enquiry has been received and saved successfully. " +
          "Our email notification is temporarily delayed, but your enquiry is safely recorded."
        );
      } else {
        alert(
          "Thank you, " + name +
          ". Your enquiry has been submitted successfully. Our team will get back to you shortly."
        );
      }

      applicationForm.reset();
      closeApplicationModal();

    } catch (error) {
      console.error("Website enquiry submission failed:", error);
      showSubmissionStatus(
        "We could not connect to the submission service. Please check your internet connection and try again. Your form details have been kept."
      );
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
        submitButton.innerHTML = originalButtonHTML;
      }
    }
  });




}


/* =========================================================
   CBT PORTAL BUTTON
========================================================= */

const cbtPortalButton =
  document.querySelector(".cbt-button");


if (cbtPortalButton) {

  cbtPortalButton.addEventListener(
    "click",
    () => {

      const isMobile =
        window.matchMedia("(max-width: 650px)").matches;


      if (isMobile) {

        alert(
          "The TUP CBT Portal can only be opened in desktop view. " +
          "Please use a desktop or laptop computer."
        );

        return;

      }


      window.location.href =
        "https://cbt.tupstechnologies.com";

    }
  );

}

/* =========================================================
   DEMO SYSTEM
   TUPS TECHNOLOGIES
========================================================= */


/*
   NEW DEMO APPS SCRIPT WEB APP URL

   We will put the URL here after creating
   the NEW Apps Script for this website.
*/

const DEMO_API_URL =
  "https://script.google.com/macros/s/AKfycbxTYxzMNezqeAUF03_YvhEx5jHWvRtU9vsQQwkbWCFZActZwY-AMPQAaKluepyPo3svSw/exec";



/* =========================================================
   DEMO CATEGORY INFORMATION
========================================================= */

const DEMO_CATEGORIES = {

  school: {

    title:
      "TUPS School Management App",

    subtitle:
      "Explore our School Management App through these demonstration videos."

  },


  cbt: {

    title:
      "TUPS CBT",

    subtitle:
      "Explore TUPS CBT through our demonstration videos."

  }

};



/* =========================================================
   DEMO NAVIGATION
========================================================= */

function initializeDemoNavigation() {


  const demoButtons =
    document.querySelectorAll(
      ".demo-category-button"
    );


  demoButtons.forEach(button => {


    button.addEventListener(
      "click",
      function () {


        const category =
          this.dataset.demoCategory;


        loadDemoCategory(category);


      }
    );


  });

}


/* =========================================================
   LOAD DEMO CATEGORY
========================================================= */

function loadDemoCategory(category) {


  const categoryInfo =
    DEMO_CATEGORIES[category];


  if (!categoryInfo) return;


  /*
    Mark Watch Demo as active
  */

  document
    .querySelectorAll(".nav-button")
    .forEach(button => {

      button.classList.remove("active");

    });


  const demoTrigger =
    document.querySelector(
      ".demo-nav-button"
    );


  if (demoTrigger) {

    demoTrigger.classList.add("active");

  }
document
  .querySelectorAll(
    ".demo-category-button"
  )
  .forEach(button => {

    button.classList.remove("active");

  });


const selectedDemoButton =
  document.querySelector(
    `.demo-category-button[data-demo-category="${category}"]`
  );


if (selectedDemoButton) {

  selectedDemoButton.classList.add("active");

}

  /*
    Display loading page
  */

  contentArea.innerHTML = `

    <section class="content-page demo-page">


      <div class="demo-page-header">

        <div class="demo-page-icon">

          <i class="fa-solid fa-circle-play"></i>

        </div>


        <div>

          <h2>
            ${categoryInfo.title}
          </h2>

          <p>
            ${categoryInfo.subtitle}
          </p>

        </div>

      </div>



      <div
        id="demo-gallery"
        class="demo-gallery"
      >

        <div class="demo-loading">

          <i class="fa-solid fa-spinner fa-spin"></i>

          <span>
            Loading demonstration videos...
          </span>

        </div>

      </div>


    </section>

  `;


  window.scrollTo({

    top: 0,

    behavior: "smooth"

  });


  fetchDemoVideos(category);

}



/* =========================================================
   FETCH DEMO VIDEOS
========================================================= */

function fetchDemoVideos(category) {


  const gallery =
    document.getElementById(
      "demo-gallery"
    );


  if (!gallery) return;


  /*
    Make sure Apps Script URL has been
    configured.
  */

  if (
  !DEMO_API_URL ||
  DEMO_API_URL ===
  "PASTE_DEMO_APPS_SCRIPT_URL_HERE"
) {

  gallery.innerHTML = `

    <div class="demo-message">

      <i class="fa-solid fa-circle-info"></i>

      <h3>
        Demo Videos
      </h3>

      <p>
        The demonstration video service
        is being connected.
      </p>

    </div>

  `;

  return;

}


  /*
    JSONP callback name
  */

  const callbackName =
    "tupsDemoCallback_" +
    Date.now();



  window[callbackName] =
    function (response) {


      /*
        Remove callback
      */

      delete window[callbackName];


      /*
        Remove script element
      */

      const script =
        document.getElementById(
          callbackName
        );


      if (script) {

        script.remove();

      }


      /*
        Handle server error
      */

      if (
        !response ||
        response.success !== true
      ) {


        renderDemoError(
          gallery,
          response &&
          response.message
            ? response.message
            : "Unable to load demonstration videos."
        );


        return;

      }


      /*
        Render returned videos
      */

      renderDemoGallery(
        gallery,
        response.videos || []
      );


    };



  /*
    Create JSONP request
  */

  const script =
    document.createElement("script");


  script.id =
    callbackName;


  script.src =
    DEMO_API_URL +
    "?category=" +
    encodeURIComponent(category) +
    "&callback=" +
    encodeURIComponent(callbackName);



  script.onerror =
    function () {


      delete window[callbackName];


      script.remove();


      renderDemoError(
        gallery,
        "The demonstration video service could not be reached."
      );


    };


  document
    .body
    .appendChild(script);

}



/* =========================================================
   RENDER DEMO GALLERY
========================================================= */

function renderDemoGallery(
  gallery,
  videos
) {


  if (!videos.length) {


    gallery.innerHTML = `

      <div class="demo-message">

        <i class="fa-solid fa-video-slash"></i>

        <h3>
          No Demo Videos Yet
        </h3>

        <p>
          Demonstration videos for this
          section will be available soon.
        </p>

      </div>

    `;


    return;

  }



  gallery.innerHTML =
    videos
      .map(video => `

        <article
          class="demo-card"
          data-video-id="${escapeDemoHTML(video.id)}"
          data-video-title="${escapeDemoHTML(video.name)}"
        >


          <div class="demo-thumbnail">


            <img
              src="${escapeDemoHTML(video.thumbnailUrl)}"
              alt="${escapeDemoHTML(video.name)}"
              loading="lazy"
            >


            <div class="demo-play-overlay">

              <span>

                <i class="fa-solid fa-play"></i>

              </span>

            </div>


          </div>



          <div class="demo-card-content">


            <h3>
              ${escapeDemoHTML(video.name)}
            </h3>


            <button
              type="button"
              class="demo-watch-button"
              data-video-id="${escapeDemoHTML(video.id)}"
              data-video-title="${escapeDemoHTML(video.name)}"
            >

              <i class="fa-solid fa-circle-play"></i>

              Watch Demo

            </button>


          </div>


        </article>

      `)
      .join("");


  /*
    Attach video click events
  */

  gallery
    .querySelectorAll(
      ".demo-card, .demo-watch-button"
    )
    .forEach(element => {


      element.addEventListener(
        "click",
        function (event) {


          /*
            Prevent card click from firing twice
          */

          if (
            event.target.closest(
              ".demo-watch-button"
            )
          ) {

            event.stopPropagation();

          }


          const videoId =
            this.dataset.videoId;


          const videoTitle =
            this.dataset.videoTitle;


          if (
            videoId &&
            videoTitle
          ) {

            openDemoVideo(
              videoId,
              videoTitle
            );

          }

        }
      );


    });

}



/* =========================================================
   DEMO ERROR
========================================================= */

function renderDemoError(
  gallery,
  message
) {


  gallery.innerHTML = `

    <div class="demo-message demo-error">

      <i class="fa-solid fa-triangle-exclamation"></i>

      <h3>
        Demo Videos Unavailable
      </h3>

      <p>
        ${escapeDemoHTML(message)}
      </p>

      <button
        type="button"
        class="demo-retry-button"
        onclick="loadDemoCategory(
          document.querySelector('.demo-category-button.active')?.dataset.demoCategory || 'school'
        )"
      >

        <i class="fa-solid fa-rotate-right"></i>

        Try Again

      </button>

    </div>

  `;

}

/* =========================================================
   MOBILE SIDEBAR DRAWER
========================================================= */

const mobileMenuButton =
  document.getElementById("mobile-menu-button");

const sidebarHandle =
  document.getElementById("sidebar-handle");

const educationSidebar =
  document.getElementById("education-sidebar");

const sidebarOverlay =
  document.getElementById("sidebar-overlay");


function setSidebarState(isOpen) {

  if (
    !educationSidebar ||
    !sidebarHandle ||
    !sidebarOverlay
  ) {
    return;
  }

  educationSidebar.classList.toggle(
    "sidebar-open",
    isOpen
  );

  sidebarHandle.classList.toggle(
    "handle-open",
    isOpen
  );

  sidebarOverlay.classList.toggle(
    "overlay-visible",
    isOpen
  );

  sidebarHandle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  if (mobileMenuButton) {

    mobileMenuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  }

}


/* Sidebar handle */

if (sidebarHandle) {

  sidebarHandle.addEventListener(
    "click",
    () => {

      const isOpen =
        educationSidebar.classList.contains(
          "sidebar-open"
        );

      setSidebarState(!isOpen);

    }
  );

}


/* Mobile header menu */

/* =========================================================
   MOBILE HEADER NAVIGATION TOGGLE
========================================================= */

const headerMenuButton =
  document.getElementById("mobile-menu-button");

const headerSite =
  document.querySelector(".site-header");


function setHeaderNavigationState(isOpen) {

  if (!headerSite || !headerMenuButton) {
    return;
  }

  headerSite.classList.toggle(
    "mobile-navigation-open",
    isOpen
  );

  headerMenuButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  headerMenuButton.setAttribute(
    "aria-label",
    isOpen
      ? "Close navigation"
      : "Open navigation"
  );

  const icon =
    headerMenuButton.querySelector("i");

  if (icon) {

    icon.className =
      isOpen
        ? "fa-solid fa-xmark"
        : "fa-solid fa-bars";

  }

}


if (headerMenuButton && headerSite) {

  headerMenuButton.addEventListener(
    "click",
    () => {

      const isOpen =
        headerSite.classList.contains(
          "mobile-navigation-open"
        );

      setHeaderNavigationState(!isOpen);

    }
  );

}


/* Close when overlay is touched */

if (sidebarOverlay) {

  sidebarOverlay.addEventListener(
    "click",
    () => {

      setSidebarState(false);

    }
  );

}


/* Close after selecting a sidebar item */

if (educationSidebar) {

  educationSidebar.addEventListener(
    "click",
    (event) => {

      const selectedItem =
        event.target.closest(
          "button, a"
        );

      if (!selectedItem) {
        return;
      }

      if (
        window.matchMedia(
          "(max-width: 650px)"
        ).matches
      ) {

        setSidebarState(false);

      }

    }
  );

}


/* Close drawer with Escape */

document.addEventListener(
  "keydown",
  (event) => {

    if (event.key === "Escape") {

      setSidebarState(false);

    }

  }
);



/* =========================================================
   OPEN DEMO VIDEO
========================================================= */

function openDemoVideo(
  videoId,
  videoTitle
) {


  /*
    Remove any existing demo modal
  */

  closeDemoVideo();



  const overlay =
    document.createElement("div");


  overlay.id =
    "demo-video-modal";


  overlay.className =
    "demo-video-modal";


  overlay.innerHTML = `

    <div
      class="demo-video-dialog"
      role="dialog"
      aria-modal="true"
      aria-label="${escapeDemoHTML(videoTitle)}"
    >


      <button
        type="button"
        class="demo-video-close"
        aria-label="Close video"
      >

        <i class="fa-solid fa-xmark"></i>

      </button>



      <div class="demo-video-header">

        <h3>
          ${escapeDemoHTML(videoTitle)}
        </h3>

      </div>



      <div class="demo-video-frame">

        <iframe
          src="https://drive.google.com/file/d/${encodeURIComponent(videoId)}/preview"
          title="${escapeDemoHTML(videoTitle)}"
          allow="autoplay; fullscreen"
          allowfullscreen
        ></iframe>

      </div>


    </div>

  `;


  document.body.appendChild(
    overlay
  );


  document.body.style.overflow =
    "hidden";


  /*
    Close button
  */

  const closeButton =
    overlay.querySelector(
      ".demo-video-close"
    );


  closeButton.addEventListener(
    "click",
    closeDemoVideo
  );


  /*
    Close when clicking outside
  */

  overlay.addEventListener(
    "click",
    function (event) {


      if (
        event.target === overlay
      ) {

        closeDemoVideo();

      }

    }
  );


  /*
    ESC key
  */

  document.addEventListener(
    "keydown",
    demoEscapeHandler
  );

}



/* =========================================================
   CLOSE DEMO VIDEO
========================================================= */

function closeDemoVideo() {


  const modal =
    document.getElementById(
      "demo-video-modal"
    );


  if (modal) {

    modal.remove();

  }


  document.body.style.overflow =
    "";


  document.removeEventListener(
    "keydown",
    demoEscapeHandler
  );

}



/* =========================================================
   ESC KEY
========================================================= */

function demoEscapeHandler(event) {


  if (
    event.key === "Escape"
  ) {

    closeDemoVideo();

  }

}



/* =========================================================
   HTML ESCAPE
========================================================= */

function escapeDemoHTML(value) {


  return String(value || "")
    .replace(
      /&/g,
      "&amp;"
    )
    .replace(
      /</g,
      "&lt;"
    )
    .replace(
      />/g,
      "&gt;"
    )
    .replace(
      /"/g,
      "&quot;"
    )
    .replace(
      /'/g,
      "&#039;"
    );

}

/* =========================================================
   MOBILE HEADER MENU - CLOSE AFTER SELECTION
========================================================= */

document.addEventListener("click", function (event) {

  if (
    !window.matchMedia("(max-width: 650px)").matches
  ) {
    return;
  }

  const selectedItem = event.target.closest(
    ".main-navigation button[data-page], " +
    ".main-navigation button[data-demo-category], " +
    ".main-navigation .application-trigger"
  );

  if (!selectedItem) {
    return;
  }

  const header =
    document.querySelector(".site-header");

  const menuButton =
    document.getElementById("mobile-menu-button");

  if (header) {

    header.classList.remove(
      "mobile-navigation-open"
    );

  }

  if (menuButton) {

    menuButton.setAttribute(
      "aria-expanded",
      "false"
    );

    menuButton.setAttribute(
      "aria-label",
      "Open navigation"
    );

    const icon =
      menuButton.querySelector("i");

    if (icon) {

      icon.className =
        "fa-solid fa-bars";

    }

  }

});

/* =========================================================
   INITIALIZE DEMO NAVIGATION
========================================================= */

initializeDemoNavigation();
/* =========================================================
   MOBILE HEADER DROPDOWNS
   Header menu button is handled by
   setHeaderNavigationState() above.
========================================================= */

document.addEventListener("click", function (event) {

  /* Mobile dropdown buttons */

  const dropdownTrigger =
    event.target.closest(
      ".main-navigation > .nav-dropdown > .dropdown-trigger"
    );

  if (
    dropdownTrigger &&
    window.innerWidth <= 650
  ) {

    event.preventDefault();
    event.stopPropagation();

    const dropdown =
      dropdownTrigger.closest(".nav-dropdown");

    if (!dropdown) return;

    const wasOpen =
      dropdown.classList.contains(
        "mobile-dropdown-open"
      );

    document
      .querySelectorAll(
        ".main-navigation > .nav-dropdown"
      )
      .forEach(item => {

        item.classList.remove(
          "mobile-dropdown-open"
        );

      });

    if (!wasOpen) {

      dropdown.classList.add(
        "mobile-dropdown-open"
      );

    }

    return;
  }

});
/* =========================================================
   INITIAL PAGE
========================================================= */

window.addEventListener("popstate",function(){loadPage(getPageFromLocation(),{updateHistory:false,scroll:false});});
loadPage(getPageFromLocation(),{updateHistory:false,scroll:false});

/* =========================================================
   TUPS GA4 ENGAGEMENT EVENTS
   Tracks five non-sensitive visitor interactions.
   No form values or visitor personal data are sent to GA4.
========================================================= */

(function initializeTupsGa4EngagementEvents() {
  function sendTupsGa4Event(eventName, parameters = {}) {
    if (typeof window.gtag !== "function") {
      return;
    }

    window.gtag("event", eventName, {
      ...parameters,
      transport_type: "beacon"
    });
  }

  document.addEventListener("click", function (event) {
    const clickedElement =
      event.target instanceof Element
        ? event.target.closest("a, button")
        : null;

    if (!clickedElement) {
      return;
    }

    // 1. Contact enquiry modal opened from the Send an Enquiry action.
    if (
      clickedElement.matches(".application-trigger") &&
      (clickedElement.dataset.app || "").trim().toLowerCase() === "general enquiry"
    ) {
      sendTupsGa4Event("contact_enquiry_open", {
        link_text: (clickedElement.textContent || "").trim().slice(0, 100)
      });
    }

    // 2. Telephone link clicked.
    if (
      clickedElement.matches('a[href^="tel:"]')
    ) {
      // Do not send the telephone number or visible link text to GA4.
      sendTupsGa4Event("phone_click");
    }

    // 3. TUPS email link clicked.
    if (
      clickedElement.matches('a[href^="mailto:"]')
    ) {
      // Do not send the email address or visible link text to GA4.
      sendTupsGa4Event("email_click");
    }

    // 4 and 5. Product portal links clicked.
    const rawHref =
      clickedElement.getAttribute("href") || "";

    let destinationHost = "";
    if (rawHref) {
      try {
        destinationHost = new URL(rawHref, window.location.href).hostname.toLowerCase();
      } catch (_) {
        destinationHost = "";
      }
    }

    if (
      destinationHost === "cbt.tupstechnologies.com" ||
      clickedElement.matches(".cbt-button")
    ) {
      sendTupsGa4Event("cbt_portal_click", {
        link_url: rawHref || "https://cbt.tupstechnologies.com/",
        link_text: (clickedElement.textContent || "").trim().slice(0, 100)
      });
    } else if (
      destinationHost === "www.tupstechnologies.com" ||
      destinationHost === "tupstechnologies.com"
    ) {
      sendTupsGa4Event("school_portal_click", {
        link_url: rawHref,
        link_text: (clickedElement.textContent || "").trim().slice(0, 100)
      });
    }
  });
})();
