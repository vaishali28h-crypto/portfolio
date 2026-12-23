import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  template: `
    <section id="about" class="wrap">
      <div class="arch">
        <img
          src="images/vaishali.webp"
          alt="Portrait of Vaishali in a navy blazer"
          width="900"
          height="1143"
        />
      </div>
      <div class="text">
        <h2>I look for the pattern, then make it easy to see.</h2>
        <p>
          I’m working towards a career as a data analyst. My projects cover college prediction,
          sales dashboards, search trends and voice shopping, mostly in Python, SQL and Power BI.
        </p>
        <p>I’m certified in data science by Oracle and in AI fundamentals by Microsoft.</p>
      </div>
    </section>
  `,
  styles: `
    section {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 48px 88px;
      padding-block: 120px;
    }
    .arch {
      flex: 1 1 300px;
      max-width: 400px;
      padding-top: 44px;
      border-radius: 200px 200px 24px 24px;
      background: #d8cdf6;
      overflow: hidden;
    }
    .arch img {
      width: 100%;
      height: auto;
    }
    .text {
      flex: 2 1 440px;
      min-width: 0;
    }
    h2 {
      max-width: 16ch;
      font-size: clamp(38px, 4.6vw, 62px);
      line-height: 1.04;
    }
    p {
      max-width: 58ch;
      margin-top: 18px;
      font-size: 19px;
    }
    h2 + p {
      margin-top: 26px;
    }
    @media (max-width: 860px) {
      section {
        padding-block: 88px;
      }
      .text {
        flex-basis: 100%;
      }
    }
    @media (min-width: 601px) and (max-width: 860px) {
      section {
        flex-wrap: nowrap;
        gap: 40px;
      }
      .arch,
      .text {
        flex-basis: 0;
      }
    }
  `,
})
export class About {}
